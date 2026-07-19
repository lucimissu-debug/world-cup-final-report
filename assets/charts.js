// assets/charts.js — 2026世界杯决赛分析报告图表
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();
  var espRed = '#c8102e';
  var argBlue = '#75aadb';

  // ========== Chart 1: 历史数据统计 ==========
  var chart1 = echarts.init(document.getElementById('chart-historical'), null, { renderer: 'svg' });
  chart1.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    legend: {
      data: ['进入决赛次数', '夺冠次数', '决赛胜率%'],
      textStyle: { color: muted, fontSize: 11 },
      top: 0
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '18%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['巴西', '德国', '阿根廷', '意大利', '法国', '乌拉圭', '英格兰', '西班牙'],
      axisLabel: { color: muted, fontSize: 11 },
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false }
    },
    yAxis: [
      {
        type: 'value',
        name: '次数',
        nameTextStyle: { color: muted, fontSize: 10 },
        axisLabel: { color: muted, fontSize: 10 },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLine: { show: false }
      },
      {
        type: 'value',
        name: '胜率%',
        nameTextStyle: { color: muted, fontSize: 10 },
        axisLabel: { color: muted, fontSize: 10, formatter: '{value}%' },
        splitLine: { show: false },
        axisLine: { show: false },
        max: 100
      }
    ],
    series: [
      {
        name: '进入决赛次数',
        type: 'bar',
        data: [7, 8, 7, 6, 4, 2, 1, 2],
        itemStyle: { color: argBlue + '99', borderRadius: [3, 3, 0, 0] },
        barWidth: '25%'
      },
      {
        name: '夺冠次数',
        type: 'bar',
        data: [5, 4, 3, 4, 2, 2, 1, 1],
        itemStyle: { color: espRed + 'cc', borderRadius: [3, 3, 0, 0] },
        barWidth: '25%'
      },
      {
        name: '决赛胜率%',
        type: 'line',
        yAxisIndex: 1,
        data: [71, 50, 43, 67, 50, 100, 100, 50],
        itemStyle: { color: accent },
        lineStyle: { width: 2 },
        symbol: 'circle',
        symbolSize: 6
      }
    ]
  });
  window.addEventListener('resize', function() { chart1.resize(); });

  // ========== Chart 2: 战术雷达图 ==========
  var chart2 = echarts.init(document.getElementById('chart-tactics-radar'), null, { renderer: 'svg' });
  chart2.setOption({
    animation: false,
    tooltip: { trigger: 'item', appendToBody: true },
    legend: {
      data: ['西班牙', '阿根廷'],
      bottom: 0,
      textStyle: { color: ink, fontSize: 12 },
      itemWidth: 16,
      itemHeight: 8
    },
    radar: {
      indicator: [
        { name: '控球能力', max: 10 },
        { name: '防守稳固', max: 10 },
        { name: '进攻火力', max: 10 },
        { name: '反击效率', max: 10 },
        { name: '定位球威胁', max: 10 },
        { name: '阵容深度', max: 10 },
        { name: '大赛经验', max: 10 }
      ],
      shape: 'polygon',
      splitNumber: 5,
      axisName: { color: muted, fontSize: 11 },
      splitLine: { lineStyle: { color: rule } },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(212,160,23,0.02)', 'rgba(212,160,23,0.05)']
        }
      },
      axisLine: { lineStyle: { color: rule } },
      center: ['50%', '48%'],
      radius: '65%'
    },
    series: [{
      type: 'radar',
      data: [
        {
          value: [9.5, 9.8, 7.0, 6.0, 5.5, 8.5, 5.0],
          name: '西班牙',
          lineStyle: { color: espRed, width: 2 },
          areaStyle: { color: 'rgba(200,16,46,0.15)' },
          itemStyle: { color: espRed }
        },
        {
          value: [6.5, 6.5, 9.0, 9.0, 8.5, 6.0, 9.5],
          name: '阿根廷',
          lineStyle: { color: argBlue, width: 2 },
          areaStyle: { color: 'rgba(117,170,219,0.15)' },
          itemStyle: { color: argBlue }
        }
      ]
    }]
  });
  window.addEventListener('resize', function() { chart2.resize(); });

  // ========== Chart 3: 五层汇总对比 ==========
  var chart3 = echarts.init(document.getElementById('chart-summary'), null, { renderer: 'svg' });
  chart3.setOption({
    animation: false,
    tooltip: {
      trigger: 'axis',
      appendToBody: true,
      axisPointer: { type: 'shadow' },
      formatter: function(params) {
        var esp = params[0];
        var arg = params[1];
        var diff = arg.value - esp.value;
        var adv = diff > 0 ? '阿根廷 +' + diff : '西班牙 +' + Math.abs(diff);
        return esp.name + '<br/>' +
               '🇪🇸 西班牙: ' + esp.value + '分<br/>' +
               '🇦🇷 阿根廷: ' + arg.value + '分<br/>' +
               '<strong>' + adv + '</strong>';
      }
    },
    legend: {
      data: ['西班牙', '阿根廷'],
      top: 0,
      textStyle: { color: ink, fontSize: 12 },
      itemWidth: 16,
      itemHeight: 8
    },
    grid: { left: '3%', right: '8%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'value',
      max: 70,
      axisLabel: { color: muted, fontSize: 10 },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } },
      axisLine: { show: false }
    },
    yAxis: {
      type: 'category',
      data: ['市场验证层 (10%)', '精神属性层 (15%)', '关键对位层 (25%)', '球队基本面层 (35%)', '历史规律层 (15%)'],
      axisLabel: { color: ink, fontSize: 11 },
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false }
    },
    series: [
      {
        name: '西班牙',
        type: 'bar',
        stack: 'total',
        data: [5.6, 6.3, 11.75, 18.2, 7.05],
        itemStyle: { color: espRed },
        barWidth: '35%',
        label: {
          show: true,
          position: 'insideRight',
          color: '#fff',
          fontSize: 10,
          fontWeight: 600,
          formatter: function(p) { return p.value.toFixed(1); }
        }
      },
      {
        name: '阿根廷',
        type: 'bar',
        stack: 'total',
        data: [4.4, 8.7, 13.25, 16.8, 7.95],
        itemStyle: { color: argBlue },
        barWidth: '35%',
        label: {
          show: true,
          position: 'insideLeft',
          color: '#fff',
          fontSize: 10,
          fontWeight: 600,
          formatter: function(p) { return p.value.toFixed(1); }
        }
      }
    ]
  });
  window.addEventListener('resize', function() { chart3.resize(); });

})();
