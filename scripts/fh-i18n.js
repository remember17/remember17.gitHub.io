(function () {
  var KEY = 'fivehow-home-lang';
  var root = document.documentElement;

  // Only localized product copy passes through this fallback. Explicit translations take priority.
  var terms = {
    "记录Box": "記錄Box",
    "退出登录": "登出",
    "应用程序": "應用程式",
    "应用程式": "應用程式",
    "操作系统": "作業系統",
    "传输助手": "傳輸助手",
    "简体中文": "簡體中文",
    "文件夹": "資料夾",
    "服务器": "伺服器",
    "验证码": "驗證碼",
    "二维码": "QR碼",
    "自定义": "自訂",
    "登录": "登入",
    "账号": "帳號",
    "账户": "帳戶",
    "设置": "設定",
    "默认": "預設",
    "文件": "檔案",
    "文档": "文件",
    "软件": "軟體",
    "图片": "圖片",
    "视频": "影片",
    "支持": "支援",
    "用户": "使用者",
    "反馈": "意見回饋",
    "点击": "點選",
    "下载": "下載",
    "上传": "上傳",
    "加载": "載入",
    "数据": "資料",
    "信息": "資訊",
    "消息": "訊息",
    "记录": "記錄",
    "密码": "密碼",
    "链接": "連結",
    "网络": "網路",
    "隐私": "隱私權",
    "打开": "開啟",
    "启用": "啟用",
    "关闭": "關閉",
    "切换": "切換",
    "搜索": "搜尋",
    "通过": "透過",
    "创建": "建立",
    "添加": "新增",
    "邮箱": "電子郵件",
    "邮件": "電子郵件",
    "网页": "網頁",
    "页面": "頁面",
    "扫描": "掃描",
    "图标": "圖示",
    "系统": "系統",
    "联系": "聯絡",
    "设备": "裝置",
    "菜单": "選單",
    "任务": "任務",
    "存储": "儲存",
    "保存": "儲存",
    "后台": "背景",
    "离线": "離線",
    "在线": "線上",
    "同步": "同步",
    "界面": "介面",
    "电脑": "電腦",
    "屏幕": "螢幕",
    "日历": "行事曆",
    "硬件": "硬體",
    "缓存": "快取",
    "清单": "清單",
    "键盘": "鍵盤",
    "鼠标": "滑鼠",
    "时光": "時光",
    "里程": "里程",
    "里面": "裡面",
    "之后": "之後",
    "以后": "以後",
    "最后": "最後",
    "后续": "後續",
    "恢复": "復原",
    "重复": "重複",
    "复制": "複製",
    "开发": "開發",
    "发生": "發生",
    "发送": "傳送",
    "发现": "發現",
    "发布": "發布",
    "时区": "時區",
    "计划": "計畫",
    "头像": "大頭貼",
    "积分": "點數",
    "快速": "快速",
    "权限": "權限",
    "记账": "記帳",
    "免费": "免費"
  };
  var simplified = '与专业东丢两严个临为举么义乐习书买争于云产亲仅从们价众优会传伤伪体佣偿储儿兑关内册写决况冻减几凭击则创删别剥办务动势区医华协单卖占历参双发变叠号后吗启员响团围国图场块坚声处备复够头夹夺实审宽对寻导将尝尽届属岁币师带帮幂干并广库应开异弃张弹强归当录征径态总恶惯愿戏户执扩扫扰护报担拥择挤损换据携数断无旧时昵显暂术机杀权条来构标样档检欢汇沉沟没泄浅测济浏溃满滥灵灾点炼热状独环现电画疗监盖盘着码础确碍离种积称税稳笔筛签简类紧约级纪纯纲纳纹线练组细织终绍经绑结绕给络绝统继绩续维缓编缩网罚职联脑腾节苹范获营蓝虚补装见观规视览触誉计订认讨让训议讯记许论讼设访证评识诈诉诊译试诚话询该详语误诱说请诺读诽谁调谈谢谤谨谱负财责败账货质购贷费资赋赖赠赢趋跃踪轨转轮软轻载较辑输辖边达迁过运还这进违连迟迹适选递遗邮采释鉴针钟钥钮钱银链销错键长门闪闭问间闻阅队阶际险随隐难静页顶项顺须顾预领频题额风饮馈验骑骚骤龄';
  var traditionalForms = '與專業東丟兩嚴個臨為舉麼義樂習書買爭於雲產親僅從們價眾優會傳傷偽體傭償儲兒兌關內冊寫決況凍減幾憑擊則創刪別剝辦務動勢區醫華協單賣佔歷參雙發變疊號後嗎啓員響團圍國圖場塊堅聲處備復夠頭夾奪實審寬對尋導將嘗盡屆屬歲幣師帶幫冪乾並廣庫應開異棄張彈強歸當錄徵徑態總惡慣願戲戶執擴掃擾護報擔擁擇擠損換據攜數斷無舊時暱顯暫術機殺權條來構標樣檔檢歡匯沈溝沒洩淺測濟瀏潰滿濫靈災點煉熱狀獨環現電畫療監蓋盤著碼礎確礙離種積稱稅穩筆篩簽簡類緊約級紀純綱納紋線練組細織終紹經綁結繞給絡絕統繼績續維緩編縮網罰職聯腦騰節蘋範獲營藍虛補裝見觀規視覽觸譽計訂認討讓訓議訊記許論訟設訪證評識詐訴診譯試誠話詢該詳語誤誘說請諾讀誹誰調談謝謗謹譜負財責敗賬貨質購貸費資賦賴贈贏趨躍蹤軌轉輪軟輕載較輯輸轄邊達遷過運還這進違連遲跡適選遞遺郵採釋鑒針鐘鑰鈕錢銀鏈銷錯鍵長門閃閉問間聞閱隊階際險隨隱難靜頁頂項順須顧預領頻題額風飲饋驗騎騷驟齡';
  var pattern = new RegExp(Object.keys(terms).join('|') + '|[' + simplified + ']', 'g');
  function traditional(value) {
    return value.replace(pattern, function (word) {
      return terms[word] || traditionalForms[simplified.indexOf(word)];
    });
  }

  function valid(value) {
    return value === 'zh' || value === 'zh-Hant' || value === 'en';
  }

  function systemLanguage() {
    var tag = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    try {
      var locale = new Intl.Locale(tag.replace(/_/g, '-'));
      return locale.language !== 'zh' ? 'en' : locale.maximize().script === 'Hant' ? 'zh-Hant' : 'zh';
    } catch (_) { return 'en'; }
  }

  function detect() {
    var contentLanguage = root.getAttribute('data-fh-content-lang');
    if (contentLanguage === 'zh' || contentLanguage === 'en') return contentLanguage;
    try {
      var p = new URLSearchParams(window.location.search).get('lang');
      if (valid(p)) return p;
    } catch (_) { /* ignore */ }
    try {
      var saved = localStorage.getItem(KEY);
      if (valid(saved)) return saved;
    } catch (_) { /* ignore */ }
    return systemLanguage();
  }

  function current() {
    return root.getAttribute('data-lang') || 'en';
  }

  function parse(raw) {
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (_) { return null; }
  }

  function pick(map, lang) {
    if (!map) return '';
    if (lang === 'zh-Hant' && map[lang] == null && map.zh) return traditional(map.zh);
    return map[lang] != null ? map[lang] : (map.zh != null ? map.zh : (map.en != null ? map.en : ''));
  }

  function applyAll(lang) {
    document.querySelectorAll('[data-fh-language]').forEach(function (select) {
      try { select.value = valid(localStorage.getItem(KEY)) ? lang : 'system'; }
      catch (_) { select.value = lang; }
    });
    // New canonical attributes.
    document.querySelectorAll('[data-fh-text]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-text')), lang);
      if (v != null) n.textContent = v;
    });
    document.querySelectorAll('[data-fh-placeholder]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-placeholder')), lang);
      if (v != null) n.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-fh-aria-label]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-aria-label')), lang);
      if (v != null) n.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-fh-title]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-title')), lang);
      if (v != null) n.setAttribute('title', v);
    });
    document.querySelectorAll('[data-fh-content]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-content')), lang);
      if (v != null) n.setAttribute('content', v);
    });
    document.querySelectorAll('[data-fh-src]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-src')), lang);
      if (v) n.setAttribute('src', v);
    });
    document.querySelectorAll('[data-fh-poster]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-fh-poster')), lang);
      if (v) n.setAttribute('poster', v);
    });

    // Legacy attributes used by the home page (keeps existing
    // translations working without rewriting every node).
    document.querySelectorAll('[data-lang-copy]').forEach(function (n) {
      // Skip nodes whose data-lang-copy is intended as a key for other
      // attribute lookups (e.g. status-key) rather than direct text.
      if (n.hasAttribute('data-fh-text')) return;
      var v = pick(parse(n.getAttribute('data-lang-copy')), lang);
      if (v != null) n.textContent = v;
    });
    document.querySelectorAll('[data-lang-placeholder]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-lang-placeholder')), lang);
      if (v != null) n.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-lang-aria-label]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-lang-aria-label')), lang);
      if (v != null) n.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-lang-src]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-lang-src')), lang);
      if (v) n.setAttribute('src', v);
    });
    document.querySelectorAll('[data-lang-alt]').forEach(function (n) {
      var v = pick(parse(n.getAttribute('data-lang-alt')), lang);
      if (v != null) n.setAttribute('alt', v);
    });
  }

  function apply(lang, persist) {
    var contentLanguage = root.getAttribute('data-fh-content-lang');
    if (contentLanguage === 'zh' || contentLanguage === 'en') lang = contentLanguage;
    if (!valid(lang)) lang = systemLanguage();
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
    if (persist !== false && !contentLanguage) {
      try { localStorage.setItem(KEY, lang); } catch (_) { /* ignore */ }
    }
    applyAll(lang);
    document.dispatchEvent(new CustomEvent('fh:lang-change', { detail: { lang: lang } }));
  }

  function toggle() {
    apply(current() === 'zh' ? 'en' : current() === 'en' ? 'zh-Hant' : 'zh');
  }

  // Apply immediately so initial paint matches saved language.
  apply(detect(), valid(new URLSearchParams(window.location.search).get('lang')));
  if (window.addEventListener) window.addEventListener('languagechange', function () { apply(detect(), false); });

  // Re-apply once DOM is fully ready (in case nodes weren't yet present).
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyAll(current());
      bindToggles();
    });
  } else {
    bindToggles();
  }

  function bindToggles() {
    document.querySelectorAll('[data-fh-language]').forEach(function (select) {
      if (select.__fhLangBound) return;
      select.__fhLangBound = true;
      select.addEventListener('change', function () {
        var url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.delete('lang');
          window.history.replaceState(window.history.state, '', url);
        }
        if (select.value === 'system') {
          try { localStorage.removeItem(KEY); } catch (_) {}
          apply(systemLanguage(), false);
        } else apply(select.value);
      });
    });
    document.querySelectorAll('[data-fh-lang-toggle]').forEach(function (btn) {
      if (btn.querySelector && btn.querySelector('[data-fh-language]') || btn.__fhLangBound) return;
      btn.__fhLangBound = true;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        toggle();
      });
    });
  }

  window.__fhI18n = { traditional: traditional, apply: apply, toggle: toggle, current: current, refresh: function () { applyAll(current()); bindToggles(); } };
})();
