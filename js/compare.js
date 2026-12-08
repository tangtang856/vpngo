(function () {
  var BRANDS = [{"rank":1,"slug":"breezenet","name":"微风网络 Breezenet","score":"9.8","route":"IEPL/IPLC专线","protocols":"VLESS / Shadowsocks / Trojan","price":"¥8/月起","traffic":"200 GB/月","perGb":"¥0.040/GB","devices":"4台设备","plan1":"微风入门版：¥8 / 200 GB（¥0.040/GB，4台设备）","plan2":"微风进阶版：¥18 / 500 GB（¥0.036/GB，6台设备）","hk":"15 ms · 峰值 831 Mbps · 丢包 0.1% ~ 0.2%","hk4k":"122131 Kbps","jp":"32 ms · 峰值 792 Mbps","sg":"39 ms · 峰值 759 Mbps","tw":"17 ms · 峰值 802 Mbps","us":"120 ms · 峰值 726 Mbps","eu":"129 ms · 峰值 701 Mbps","fitFor":"预算敏感但不想妥协专线体验的学生党、日常 4K YouTube 观影用户、寻找高性价比主力机场的新手。","reviewUrl":"../posts/review-breezenet-2027.html","aff":"https://edp01.breezenetaff.com/#/?code=h4GlIXwC"},{"rank":2,"slug":"twilight","name":"暮光网络","score":"9.7","route":"专线节点","protocols":"VLESS / Trojan","price":"¥20/月起","traffic":"120 GB/月","perGb":"¥0.167/GB","devices":"4台设备","plan1":"专线基础月付：¥20 / 120 GB（¥0.167/GB，4台设备）","plan2":"海量进阶月付：¥38 / 300 GB（¥0.127/GB，6台设备）","hk":"15 ms · 峰值 818 Mbps · 丢包 0.1% ~ 0.2%","hk4k":"123110 Kbps","jp":"31 ms · 峰值 779 Mbps","sg":"39 ms · 峰值 761 Mbps","tw":"18 ms · 峰值 783 Mbps","us":"121 ms · 峰值 714 Mbps","eu":"134 ms · 峰值 713 Mbps","fitFor":"追求长期省心的主力办公用户、YouTube 4K 日常观众、家庭多终端共享用户。","reviewUrl":"../posts/review-twilight-2027.html","aff":"https://varnexa.twilightaff.com/#/?code=8EtJCnBT"},{"rank":3,"slug":"flycat","name":"飞猫云","score":"9.6","route":"IEPL/IPLC/优质中转","protocols":"Shadowsocks / VLESS / Trojan","price":"¥7/月起","traffic":"150 GB/月","perGb":"¥0.047/GB","devices":"4台设备","plan1":"特惠年付折算：¥7 / 150 GB（¥0.047/GB，4台设备）","plan2":"畅享月付版：¥16 / 350 GB（¥0.046/GB，6台设备）","hk":"15 ms · 峰值 773 Mbps · 丢包 0.1% ~ 0.3%","hk4k":"123217 Kbps","jp":"34 ms · 峰值 742 Mbps","sg":"40 ms · 峰值 727 Mbps","tw":"19 ms · 峰值 734 Mbps","us":"116 ms · 峰值 668 Mbps","eu":"130 ms · 峰值 675 Mbps","fitFor":"预算有限的学生党、新手入门第一站、日常高清流媒体与轻中度办公用户。","reviewUrl":"../posts/review-flycat-2027.html","aff":"https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx"},{"rank":4,"slug":"dalaoyun","name":"大佬云","score":"9.5","route":"优质骨干中转/专线","protocols":"Hysteria2 / VLESS / Shadowsocks","price":"¥18/月起","traffic":"180 GB/月","perGb":"¥0.100/GB","devices":"5台设备","plan1":"大佬轻享版：¥18 / 180 GB（¥0.100/GB，5台设备）","plan2":"大佬至尊版：¥38 / 450 GB（¥0.084/GB，8台设备）","hk":"9 ms · 峰值 971 Mbps · 丢包 0.0% ~ 0.1%","hk4k":"141381 Kbps","jp":"31 ms · 峰值 945 Mbps","sg":"36 ms · 峰值 913 Mbps","tw":"15 ms · 峰值 936 Mbps","us":"122 ms · 峰值 865 Mbps","eu":"137 ms · 峰值 827 Mbps","fitFor":"跨境电商运营、远程开发团队、需要 180GB 大流量且看重抗拥堵稳定性的主力用户。","reviewUrl":"../posts/review-dalaoyun-2027.html","aff":"https://a01vipaff.dalaoyunaff.com/#/?code=4hCcAB8H"},{"rank":5,"slug":"wuyou","name":"无忧","score":"9.5","route":"IPLC专线","protocols":"Shadowsocks / Trojan","price":"¥19/月起","traffic":"100 GB/月","perGb":"¥0.190/GB","devices":"4台设备","plan1":"无忧基础版：¥19 / 100 GB（¥0.190/GB，4台设备）","plan2":"无忧进阶版：¥36 / 260 GB（¥0.138/GB，6台设备）","hk":"14 ms · 峰值 802 Mbps · 丢包 0.1% ~ 0.3%","hk4k":"116083 Kbps","jp":"33 ms · 峰值 785 Mbps","sg":"38 ms · 峰值 754 Mbps","tw":"19 ms · 峰值 768 Mbps","us":"118 ms · 峰值 690 Mbps","eu":"133 ms · 峰值 675 Mbps","fitFor":"预算控制在 20 元以内、流量需求在 100GB 左右但希望拥有 IPLC 专线稳定性的办公与学习人群。","reviewUrl":"../posts/review-wuyou-2027.html","aff":"https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J"},{"rank":6,"slug":"lingmao","name":"灵猫","score":"9.4","route":"IPLC专线","protocols":"Shadowsocks / Trojan","price":"¥25/月起","traffic":"150 GB/月","perGb":"¥0.167/GB","devices":"4台设备","plan1":"IPLC专线版：¥25 / 150 GB（¥0.167/GB，4台设备）","plan2":"旗舰大流量版：¥48 / 350 GB（¥0.137/GB，6台设备）","hk":"12 ms · 峰值 879 Mbps · 丢包 0.1% ~ 0.3%","hk4k":"131858 Kbps","jp":"33 ms · 峰值 837 Mbps","sg":"37 ms · 峰值 832 Mbps","tw":"16 ms · 峰值 844 Mbps","us":"115 ms · 峰值 764 Mbps","eu":"132 ms · 峰值 749 Mbps","fitFor":"注重晚高峰稳定性的白领办公族、Netflix/YouTube 4K 追剧爱好者、寻找长期省心主力的用户。","reviewUrl":"../posts/review-lingmao-2027.html","aff":"https://vip02.civetaff.com/#/?code=SXY8qyrG"},{"rank":7,"slug":"flashleap","name":"闪跃 FlashLeap","score":"9.4","route":"IPLC纯专线","protocols":"Shadowsocks / Trojan / VLESS","price":"¥24/月起","traffic":"150 GB/月","perGb":"¥0.160/GB","devices":"4台设备","plan1":"纯专线入门版：¥24 / 150 GB（¥0.160/GB，4台设备）","plan2":"纯专线进阶版：¥46 / 360 GB（¥0.128/GB，6台设备）","hk":"11 ms · 峰值 960 Mbps · 丢包 0.0%","hk4k":"139705 Kbps","jp":"33 ms · 峰值 946 Mbps","sg":"35 ms · 峰值 895 Mbps","tw":"15 ms · 峰值 918 Mbps","us":"115 ms · 峰值 840 Mbps","eu":"135 ms · 峰值 829 Mbps","fitFor":"外服联机游戏玩家、实时音视频会议用户、对晚高峰零卡顿有刚需的进阶用户。","reviewUrl":"../posts/review-flashleap-2027.html","aff":"https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3"},{"rank":8,"slug":"firefly","name":"萤火虫（Firefly）","score":"9.3","route":"优质线路","protocols":"Shadowsocks / Trojan","price":"¥8/月起","traffic":"60 GB/月","perGb":"¥0.133/GB","devices":"3台设备","plan1":"特惠年付折算：¥8 / 60 GB（¥0.133/GB，3台设备）","plan2":"标准月付版：¥16 / 160 GB（¥0.100/GB，5台设备）","hk":"19 ms · 峰值 546 Mbps · 丢包 0.4% ~ 0.8%","hk4k":"80481 Kbps","jp":"49 ms · 峰值 537 Mbps","sg":"59 ms · 峰值 518 Mbps","tw":"31 ms · 峰值 519 Mbps","us":"143 ms · 峰值 483 Mbps","eu":"172 ms · 峰值 450 Mbps","fitFor":"轻度上网、学术查资料、日常社媒交流及预算严格控制在 10 元以内的学生群体。","reviewUrl":"../posts/review-firefly-2027.html","aff":"https://vip02.fireflyaff.com/#/?code=uTKLkAyC"},{"rank":9,"slug":"kuajie","name":"跨界","score":"9.3","route":"全专线架构","protocols":"Shadowsocks / Trojan / VLESS","price":"¥20/月起","traffic":"120 GB/月","perGb":"¥0.167/GB","devices":"4台设备","plan1":"全专线基础版：¥20 / 120 GB（¥0.167/GB，4台设备）","plan2":"全专线旗舰版：¥42 / 320 GB（¥0.131/GB，6台设备）","hk":"15 ms · 峰值 835 Mbps · 丢包 0.1% ~ 0.2%","hk4k":"128311 Kbps","jp":"30 ms · 峰值 808 Mbps","sg":"38 ms · 峰值 782 Mbps","tw":"17 ms · 峰值 784 Mbps","us":"120 ms · 峰值 741 Mbps","eu":"132 ms · 峰值 704 Mbps","fitFor":"跨境电商运营、多设备协同办公白领、偏好全专线一致体验的用户。","reviewUrl":"../posts/review-kuajie-2027.html","aff":"https://vip02.kuajieaff.com/#/?code=gUdHVaoC"},{"rank":10,"slug":"invisible","name":"隐形人","score":"9.2","route":"IEPL纯专线","protocols":"Shadowsocks / Trojan / VLESS","price":"¥24/月起","traffic":"144 GB/月","perGb":"¥0.167/GB","devices":"5台设备","plan1":"纯专线入门版：¥24 / 144 GB（¥0.167/GB，5台设备）","plan2":"纯专线主力版：¥48 / 350 GB（¥0.137/GB，8台设备）","hk":"10 ms · 峰值 991 Mbps · 丢包 0.0%","hk4k":"157691 Kbps","jp":"32 ms · 峰值 980 Mbps","sg":"37 ms · 峰值 926 Mbps","tw":"17 ms · 峰值 964 Mbps","us":"118 ms · 峰值 911 Mbps","eu":"131 ms · 峰值 849 Mbps","fitFor":"重度 ChatGPT/Claude 用户、晚高峰 4K 影音爱好者、需要高可靠 IEPL 纯专线的专业用户。","reviewUrl":"../posts/review-invisible-2027.html","aff":"https://varnexa.invisibleaff.com/#/?code=5BkMj6bD"},{"rank":11,"slug":"flyv","name":"飞V","score":"9.2","route":"优化线路","protocols":"Trojan / Shadowsocks","price":"¥4.9/月起","traffic":"100 GB/月","perGb":"¥0.049/GB","devices":"3台设备","plan1":"轻量入门版：¥4.9 / 100 GB（¥0.049/GB，3台设备）","plan2":"不限时海量版：¥29 / 200 GB（¥0.145/GB，5台设备）","hk":"22 ms · 峰值 625 Mbps · 丢包 0.4% ~ 0.8%","hk4k":"98952 Kbps","jp":"52 ms · 峰值 595 Mbps","sg":"53 ms · 峰值 588 Mbps","tw":"29 ms · 峰值 581 Mbps","us":"140 ms · 峰值 540 Mbps","eu":"166 ms · 峰值 534 Mbps","fitFor":"预算极低的学生用户、低频上网需求者、为现有主力机场配置第二条备用订阅的用户。","reviewUrl":"../posts/review-flyv-2027.html","aff":"https://varnexa.flyvaff.com/#/?code=Ks7qO8qe"},{"rank":12,"slug":"laddercloud","name":"梯子云 LadderCloud","score":"9.1","route":"优化中转/专线","protocols":"Shadowsocks / Trojan / VLESS","price":"¥25/月起","traffic":"125 GB/月","perGb":"¥0.200/GB","devices":"4台设备","plan1":"中转基础版：¥25 / 125 GB（¥0.200/GB，4台设备）","plan2":"海量专线版：¥48 / 350 GB（¥0.137/GB，6台设备）","hk":"15 ms · 峰值 814 Mbps · 丢包 0.1% ~ 0.2%","hk4k":"119910 Kbps","jp":"33 ms · 峰值 791 Mbps","sg":"36 ms · 峰值 770 Mbps","tw":"15 ms · 峰值 774 Mbps","us":"120 ms · 峰值 712 Mbps","eu":"131 ms · 峰值 704 Mbps","fitFor":"注重多设备共享便利性、日常重度音视频与社媒浏览用户。","reviewUrl":"../posts/review-laddercloud-2027.html","aff":"https://varnexa.ladderaff.com/#/?code=eC6eLAbq"},{"rank":13,"slug":"wavenet","name":"浪网 WaveNet","score":"9.1","route":"自研客户端优化线路","protocols":"自研客户端 / 主流通用订阅","price":"¥30/月起","traffic":"150 GB/月","perGb":"¥0.200/GB","devices":"5台设备","plan1":"自研优化版：¥30 / 150 GB（¥0.200/GB，5台设备）","plan2":"自研旗舰版：¥58 / 360 GB（¥0.161/GB，8台设备）","hk":"12 ms · 峰值 995 Mbps · 丢包 0.0%","hk4k":"158039 Kbps","jp":"49 ms · 峰值 983 Mbps","sg":"54 ms · 峰值 937 Mbps","tw":"30 ms · 峰值 945 Mbps","us":"140 ms · 峰值 889 Mbps","eu":"160 ms · 峰值 853 Mbps","fitFor":"不想折腾复杂客户端、预算充裕、看重高码率视频与省心一键体验的用户。","reviewUrl":"../posts/review-wavenet-2027.html","aff":"https://varnexa.wavenetaff.com/#/?code=8fwQQBdy"},{"rank":14,"slug":"lingdong","name":"灵动云","score":"9.0","route":"优化节点","protocols":"Shadowsocks / Trojan","price":"¥20/月起","traffic":"100 GB/月","perGb":"¥0.200/GB","devices":"4台设备","plan1":"均衡基础版：¥20 / 100 GB（¥0.200/GB，4台设备）","plan2":"畅享月付版：¥36 / 260 GB（¥0.138/GB，6台设备）","hk":"22 ms · 峰值 559 Mbps · 丢包 0.4% ~ 0.8%","hk4k":"84364 Kbps","jp":"48 ms · 峰值 551 Mbps","sg":"59 ms · 峰值 521 Mbps","tw":"32 ms · 峰值 547 Mbps","us":"143 ms · 峰值 500 Mbps","eu":"163 ms · 峰值 477 Mbps","fitFor":"追求简洁省心、流量需求在 100GB 以内的日常办公与轻度影音用户。","reviewUrl":"../posts/review-lingdong-2027.html","aff":"https://varnexa.lingdongaff.com/#/?code=kd4yTgUr"},{"rank":15,"slug":"globalcloud","name":"全球云","score":"9.0","route":"中转优化","protocols":"Shadowsocks / Trojan","price":"¥20/月起","traffic":"120 GB/月","perGb":"¥0.167/GB","devices":"4台设备","plan1":"中转经典版：¥20 / 120 GB（¥0.167/GB，4台设备）","plan2":"中转海量版：¥38 / 300 GB（¥0.127/GB，6台设备）","hk":"12 ms · 峰值 848 Mbps · 丢包 0.1% ~ 0.2%","hk4k":"123393 Kbps","jp":"47 ms · 峰值 839 Mbps","sg":"59 ms · 峰值 781 Mbps","tw":"30 ms · 峰值 819 Mbps","us":"146 ms · 峰值 744 Mbps","eu":"171 ms · 峰值 719 Mbps","fitFor":"中等流量需求（每月 60–120GB）的上班族与学生，日常网页浏览与音视频流媒体用户。","reviewUrl":"../posts/review-globalcloud-2027.html","aff":"https://sswdh.gcvipaff.com/#/?code=8N1mSmYo"}];

  var selA = document.getElementById('compareA');
  var selB = document.getElementById('compareB');
  var selC = document.getElementById('compareC');
  var headRow = document.getElementById('compareHead');
  var bodyEl = document.getElementById('compareBody');
  var presetBtns = document.querySelectorAll('.preset-btn');
  if (!selA || !selB || !selC || !headRow || !bodyEl) return;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fillSelect(sel, allowEmpty) {
    var html = allowEmpty ? '<option value="">（不对比第 3 家）</option>' : '';
    for (var i = 0; i < BRANDS.length; i++) {
      var b = BRANDS[i];
      html += '<option value="' + esc(b.slug) + '">#' + b.rank + ' ' + esc(b.name) + '（' + esc(b.price) + ' / ' + esc(b.traffic) + '）</option>';
    }
    sel.innerHTML = html;
  }

  function bySlug(slug) {
    for (var i = 0; i < BRANDS.length; i++) {
      if (BRANDS[i].slug === slug) return BRANDS[i];
    }
    return null;
  }

  function render() {
    var picked = [bySlug(selA.value), bySlug(selB.value), bySlug(selC.value)].filter(Boolean);
    if (!picked.length) return;

    headRow.innerHTML = '<th class="col-metric">对比维度</th>' + picked.map(function (b) {
      return '<th class="col-brand">#' + b.rank + ' ' + esc(b.name) + ' <span class="score-pill">' + esc(b.score) + ' 分</span></th>';
    }).join('');

    var rows = [
      ['核心线路架构', function (b) { return '<span class="badge">' + esc(b.route) + '</span>'; }],
      ['支持协议栈', function (b) { return '<code>' + esc(b.protocols) + '</code>'; }],
      ['入门价格与流量', function (b) { return '<strong>' + esc(b.price) + '</strong> · ' + esc(b.traffic); }],
      ['入门单 GB 成本', function (b) { return '<strong>' + esc(b.perGb) + '</strong>'; }],
      ['入门套餐详情', function (b) { return esc(b.plan1); }],
      ['进阶高流量套餐', function (b) { return esc(b.plan2); }],
      ['香港晚高峰实测', function (b) { return esc(b.hk); }],
      ['香港 YouTube 4K 速率', function (b) { return esc(b.hk4k); }],
      ['日本东京实测', function (b) { return esc(b.jp); }],
      ['新加坡节点实测', function (b) { return esc(b.sg); }],
      ['台湾节点实测', function (b) { return esc(b.tw); }],
      ['美国洛杉矶实测', function (b) { return esc(b.us); }],
      ['欧洲德/英实测', function (b) { return esc(b.eu); }],
      ['最适合人群', function (b) { return esc(b.fitFor); }],
      ['测评与官网入口', function (b) {
        return '<div class="compare-actions-row"><a class="btn btn-secondary btn-sm" href="' + esc(b.reviewUrl) + '">详细测评</a><a class="btn btn-primary btn-sm" href="' + esc(b.aff) + '" target="_blank" rel="noopener noreferrer nofollow">前往官网 →</a></div>';
      }]
    ];

    bodyEl.innerHTML = rows.map(function (r) {
      return '<tr><td><strong>' + esc(r[0]) + '</strong></td>' + picked.map(function (b) {
        return '<td>' + r[1](b) + '</td>';
      }).join('') + '</tr>';
    }).join('');
  }

  fillSelect(selA, false);
  fillSelect(selB, false);
  fillSelect(selC, true);

  selA.value = 'breezenet';
  selB.value = 'twilight';
  selC.value = 'flycat';
  render();

  selA.addEventListener('change', render);
  selB.addEventListener('change', render);
  selC.addEventListener('change', render);

  for (var i = 0; i < presetBtns.length; i++) {
    presetBtns[i].addEventListener('click', function () {
      for (var j = 0; j < presetBtns.length; j++) presetBtns[j].classList.remove('is-active');
      this.classList.add('is-active');
      selA.value = this.getAttribute('data-a') || 'breezenet';
      selB.value = this.getAttribute('data-b') || 'twilight';
      selC.value = this.getAttribute('data-c') || '';
      render();
    });
  }
})();
