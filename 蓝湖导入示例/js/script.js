// 充电桩运营管理平台 - 交互逻辑
(function () {
  'use strict';

  var data = window.appData || {};

  // ===== 导航切换 =====
  function initNavigation() {
    var navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var pageName = this.getAttribute('data-page');

        // 切换导航激活状态
        navItems.forEach(function (n) { n.classList.remove('active'); });
        this.classList.add('active');

        // 切换页面
        document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
        var targetPage = document.getElementById('page-' + pageName);
        if (targetPage) {
          targetPage.classList.add('active');
        }
      });
    });
  }

  // ===== 柱状图 =====
  function initChart() {
    var chartBars = document.getElementById('chartBars');
    if (!chartBars) return;

    var chartData = data.chartData || [];
    var maxValue = Math.max.apply(null, chartData.map(function (d) { return d.value; }));

    var html = '';
    chartData.forEach(function (item) {
      var heightPercent = (item.value / maxValue * 100).toFixed(1);
      html +=
        '<div class="chart-bar-wrapper">' +
          '<div class="chart-bar-value">' + item.value.toLocaleString() + '</div>' +
          '<div class="chart-bar" style="height: ' + heightPercent + '%"></div>' +
          '<div class="chart-bar-label">' + item.day + '</div>' +
        '</div>';
    });
    chartBars.innerHTML = html;
  }

  // ===== 充电站表格 =====
  function initStationTable() {
    var tbody = document.getElementById('stationTableBody');
    if (!tbody) return;

    var stations = data.stations || [];
    var html = '';
    stations.forEach(function (s) {
      var statusClass = s.status === 'online' ? 'online' : 'offline';
      var statusText = s.status === 'online' ? '运营中' : '离线';
      html +=
        '<tr>' +
          '<td>' + s.name + '</td>' +
          '<td>' + s.address + '</td>' +
          '<td>' + s.count + '</td>' +
          '<td><span class="status-tag ' + statusClass + '">' + statusText + '</span></td>' +
          '<td><button class="btn-link">查看详情</button></td>' +
        '</tr>';
    });
    tbody.innerHTML = html;
  }

  // ===== 订单表格 =====
  function initOrderTable() {
    var tbody = document.getElementById('orderTableBody');
    if (!tbody) return;

    var orders = data.orders || [];
    var html = '';
    orders.forEach(function (o) {
      var statusClass = o.status === 'completed' ? 'completed' : 'charging';
      var statusText = o.status === 'completed' ? '已完成' : '充电中';
      html +=
        '<tr>' +
          '<td>' + o.id + '</td>' +
          '<td>' + o.user + '</td>' +
          '<td>' + o.station + '</td>' +
          '<td>' + o.amount + '</td>' +
          '<td>' + o.time + '</td>' +
          '<td><span class="status-tag ' + statusClass + '">' + statusText + '</span></td>' +
        '</tr>';
    });
    tbody.innerHTML = html;
  }

  // ===== 初始化 =====
  function init() {
    initNavigation();
    initChart();
    initStationTable();
    initOrderTable();
  }

  // DOM 加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();