const App = {
  root: null,
  currentView: 'home',

  init() {
    this.root = document.getElementById('app');
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  },

  handleRoute() {
    const hash = window.location.hash.replace('#', '') || 'home';
    this.currentView = hash;
    this.render();
  },

  navigate(path) {
    window.location.hash = path;
  },

  render() {
    let content = '';
    
    switch(this.currentView) {
      case 'home':
        content = this.renderHome();
        break;
      case 'kiosk':
        content = this.renderKiosk();
        break;
      case 'email':
        content = this.renderEmail();
        break;
      case 'smartphone':
        content = this.renderSmartphone();
        break;
      default:
        content = this.renderHome();
    }

    this.root.innerHTML = `
      <header class="header">
        <div class="header-logo">나란히</div>
        <div class="header-home" onclick="location.hash='home'">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </div>
      </header>
      <main class="view-container">
        ${content}
      </main>
    `;
    
    this.bindEvents();
  },

  renderHome() {
    return `
      <div style="padding-top: 40px; position: relative; z-index: 1;">
        <!-- 배경 데코 요소 -->
        <svg style="position:absolute; right:10%; top:20px; z-index:-1; opacity:0.1" width="100" height="150" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22M12 6l-7 12h14"></path></svg>
        <svg style="position:absolute; right:15%; top:150px; z-index:-1; opacity:0.1" width="150" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22M12 6l-7 12h14"></path></svg>

        <div class="tooltip float-anim" style="margin-bottom: 48px; border-top-left-radius: 4px;">
          <div style="background-color: var(--color-secondary); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-dark)" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
          </div>
          <h2 style="font-size: 28px; font-weight: 700; color: #000; letter-spacing: -0.5px;">무엇을 배워볼까요?</h2>
          <div class="tooltip-tail"></div>
        </div>

        <div style="display: flex; gap: 24px; flex-wrap: wrap;">
          <!-- Kiosk Card -->
          <div style="flex: 1.5; min-width: 300px; background: var(--color-white); border-radius: var(--radius-lg); padding: 32px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column;">
            <div style="width: 72px; height: 72px; background: var(--color-secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 24px;">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-dark)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            </div>
            <h3 style="font-size: 24px; margin-bottom: 12px; font-weight: 700;">키오스크 체험하기</h3>
            <p style="color: var(--color-gray); margin-bottom: 32px; font-size: 16px;">식당이나 카페에서 주문하는 방법을 연습해요</p>
            <div style="margin-top: auto; display: flex; justify-content: flex-end;">
              <button class="btn btn-primary" onclick="location.hash='kiosk'" style="padding: 12px 24px; font-size: 16px;">
                시작하기 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
              </button>
            </div>
          </div>

          <!-- Email Card -->
          <div style="flex: 1; min-width: 200px; background: var(--color-secondary); border-radius: var(--radius-lg); padding: 32px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; text-align: center; position:relative; overflow:hidden;" onclick="location.hash='email'">
            <div style="width: 80px; height: 80px; background: var(--color-white); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 24px; box-shadow: var(--shadow-sm); z-index:1;">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-text)" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <h3 style="font-size: 24px; font-weight: 700; color: var(--color-text); z-index:1;">이메일 연습하기</h3>
          </div>
        </div>

        <!-- Smartphone Card -->
        <div style="margin-top: 24px; background: var(--color-secondary-light); border: 2px solid var(--color-secondary); border-radius: var(--radius-full); padding: 24px 32px; display: flex; align-items: center; gap: 24px; cursor: pointer; transition: transform 0.2s ease;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'" onclick="location.hash='smartphone'">
          <div style="width: 64px; height: 64px; background: var(--color-white); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-sm);">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-text)" stroke-width="2" rx="2" ry="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 24px; font-weight: 700; color: var(--color-primary-dark); margin-bottom: 4px;">스마트폰 기초 익히기</h3>
            <p style="color: var(--color-primary); font-size: 16px;">전화 걸기, 문자 보내기, 화면 밝기 조절 등</p>
          </div>
          <div>
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-dark)" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
          </div>
        </div>
      </div>
    `;
  },

  renderKiosk() {
    return `
      <div style="display: flex; gap: 40px; height: 100%; flex-direction: row;">
        <!-- Left: Steps -->
        <div style="width: 280px; display: flex; flex-direction: column; gap: 24px; flex-shrink: 0;">
          <div style="background: var(--color-secondary-light); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 32px 24px;">
            <h2 style="font-size: 24px; font-weight: 700; margin-bottom: 24px;">진행 단계</h2>
            
            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div style="display:flex; align-items:center; gap:16px; background:var(--color-primary-dark); color:white; padding:12px 16px; border-radius:var(--radius-full);">
                <div style="width:28px; height:28px; background:white; color:var(--color-primary-dark); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold;">1</div>
                <div style="font-weight:700;">카테고리 선택</div>
              </div>
              <div style="display:flex; align-items:center; gap:16px; color:var(--color-gray); padding:12px 16px;">
                <div style="width:28px; height:28px; background:#E5D5CD; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold;">2</div>
                <div style="font-weight:700;">메뉴 선택</div>
              </div>
              <div style="display:flex; align-items:center; gap:16px; color:var(--color-gray); padding:12px 16px;">
                <div style="width:28px; height:28px; background:#E5D5CD; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold;">3</div>
                <div style="font-weight:700;">장바구니 확인</div>
              </div>
              <div style="display:flex; align-items:center; gap:16px; color:var(--color-gray); padding:12px 16px;">
                <div style="width:28px; height:28px; background:#E5D5CD; color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold;">4</div>
                <div style="font-weight:700;">결제하기</div>
              </div>
            </div>
          </div>
          
          <div style="border: 2px dashed var(--color-primary); border-radius: var(--radius-md); padding: 24px; background: #FAF3EF;">
            <div style="display:flex; align-items:center; gap:8px; font-weight:700; margin-bottom:12px; color:var(--color-primary-dark);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg> 도움말
            </div>
            <p style="color:var(--color-gray); font-size:15px; line-height:1.6;">키오스크에서는 마시고 싶은 음료의 종류를 먼저 선택해야 해요.</p>
          </div>
        </div>

        <!-- Center: Kiosk Device -->
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 16px;">
          
          <div class="tooltip pulse-anim" style="margin-bottom: 24px; border: 2px solid var(--color-secondary); padding: 16px 40px; position:relative; overflow:visible;">
            <div style="display:flex; align-items:center; gap:16px;">
               <div style="background:#FCEBD5; width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--color-primary-dark);">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
               </div>
               <div style="font-size:20px; font-weight:700;">화면에서 <span style="color:var(--color-primary-dark)">'커피'</span> 버튼을 눌러보세요!</div>
            </div>
            <div class="tooltip-tail" style="left: 50%; transform: translateX(-50%) rotate(45deg); bottom:-10px; border-right: 2px solid var(--color-secondary); border-bottom: 2px solid var(--color-secondary);"></div>
          </div>

          <!-- Device -->
          <div class="device-kiosk">
            <!-- Header -->
            <div style="background: #2D1A13; color: white; padding: 24px 32px; display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size: 24px; font-weight: 700;">Naranhi Cafe</div>
              <div style="display:flex; align-items:center; gap:8px; font-size:16px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> 한국어</div>
            </div>
            <!-- Tabs -->
            <div style="display:flex; border-bottom:1px solid #E5D5CD;">
              <div style="flex:1; background:var(--color-primary-dark); color:white; padding:24px; text-align:center; font-size:24px; font-weight:700; position:relative;">
                커피
                <div class="pulse-anim" style="position:absolute; inset:-4px; border:4px solid var(--color-primary-dark); border-radius:12px; pointer-events:none;"></div>
                <div style="position:absolute; bottom:-30px; right:10px; width:48px; height:48px; z-index:10;">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#E2BFB3" stroke-width="2" style="background:#825541; border-radius:50%; box-shadow:0 4px 8px rgba(0,0,0,0.2);"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                </div>
              </div>
              <div style="flex:1; padding:24px; text-align:center; color:var(--color-gray); font-weight:700;">논커피</div>
              <div style="flex:1; padding:24px; text-align:center; color:var(--color-gray); font-weight:700;">주스/티</div>
            </div>
            <!-- Content -->
            <div style="padding: 24px; display:flex; gap:24px; background:#FAF3EF; min-height:200px;">
              <div style="flex:1; background:white; border-radius:16px; padding:40px; display:flex; align-items:center; justify-content:center; opacity:0.3; border: 2px solid var(--color-border);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
              </div>
              <div style="flex:1; background:white; border-radius:16px; padding:40px; display:flex; align-items:center; justify-content:center; opacity:0.3; border: 2px solid var(--color-border);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
              </div>
            </div>
            <!-- Bottom -->
            <div style="background:white; padding:24px 32px; display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E5D5CD;">
               <div>
                 <div style="font-weight:700; font-size:14px; margin-bottom:4px; color:var(--color-text);">선택된 상품</div>
                 <div style="color:var(--color-gray);">상품을 선택해 주세요</div>
               </div>
               <button class="btn" style="background:#CDC5C0; color:white; font-size:24px; padding:16px 40px;">주문하기</button>
            </div>
          </div>
        </div>
      </div>

      <div class="bottom-nav">
        <button class="btn btn-secondary" onclick="location.hash='email'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> 이전으로
        </button>
        <button class="btn btn-primary" onclick="location.hash='smartphone'">
          다음으로 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    `;
  },

  renderEmail() {
    return `
      <div style="display: flex; gap: 32px; height: 100%;">
        <!-- Left: Form Area -->
        <div style="flex: 1; display: flex; flex-direction: column;">
          
          <div class="tooltip float-anim" style="margin-bottom: 24px; border-bottom-left-radius: 4px; background-color: var(--color-secondary-light); color: var(--color-text);">
            <div>
              <div style="display:flex; align-items:center; gap:8px; font-weight:700; margin-bottom:8px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                함께 연습해봐요!
              </div>
              <p>여기에 받는 사람의 주소를 적어요.</p>
            </div>
            <div class="tooltip-tail" style="background-color: var(--color-secondary-light); bottom: -8px; left: 24px;"></div>
          </div>

          <div style="background: var(--color-white); border: 2px solid #E5D5CD; border-radius: var(--radius-lg); padding: 32px; flex: 1; display:flex; flex-direction:column;">
            <div class="form-group">
              <label class="form-label">받는 사람</label>
              <input type="text" class="form-input" placeholder="example@email.com" value="example@email.com" />
            </div>
            <div class="form-group">
              <label class="form-label">제목</label>
              <input type="text" class="form-input" placeholder="메일 제목을 입력하세요" />
            </div>
            <div class="form-group" style="flex:1;">
              <label class="form-label">내용</label>
              <textarea class="form-textarea" style="height: 100%; min-height: 150px;" placeholder="전하고 싶은 내용을 입력하세요"></textarea>
            </div>
            
            <button class="btn btn-primary" style="width: 100%; margin-top: 24px; padding: 20px;">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
               보내기
            </button>
          </div>
        </div>

        <!-- Right: Help Area -->
        <div style="width: 300px; display: flex; flex-direction: column; gap: 24px;">
          <!-- Help Card -->
          <div style="background: #F4EFEB; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 24px;">
            <h3 style="font-size: 20px; font-weight: 700; color: var(--color-primary-dark); margin-bottom: 16px;">도움말</h3>
            <div style="background: var(--color-white); border-radius: var(--radius-md); padding: 16px; margin-bottom: 16px;">
              <div style="font-size:14px; font-weight:700; color:var(--color-gray); margin-bottom:4px;">연습용 주소</div>
              <div style="color:var(--color-primary-dark); font-weight:700; background:#FCEBD5; padding:8px 12px; border-radius:8px; display:inline-block;">naranhi@hello.com</div>
            </div>
            <div style="display:flex; gap:8px; color:var(--color-gray); font-size:14px;">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
               <p style="margin:0;">주소를 모두 입력하면 다음 칸으로 넘어가세요.</p>
            </div>
          </div>

          <!-- Character Card -->
          <div style="background: var(--color-secondary-light); border-radius: var(--radius-lg); padding: 32px 24px; text-align: center; display:flex; flex-direction:column; align-items:center;">
             <div style="width: 120px; height: 120px; background: var(--color-white); border-radius: 50%; box-shadow: var(--shadow-sm); display:flex; align-items:center; justify-content:center; margin-bottom: 16px; overflow:hidden; border: 4px solid var(--color-white);">
                <!-- Character -->
                <div style="width:80%; height:80%; background:#FCEBD5; border-radius:50%; position:relative;">
                   <div style="position:absolute; top:35%; left:30%; width:8px; height:8px; background:#3F2E3F; border-radius:50%;"></div>
                   <div style="position:absolute; top:35%; right:30%; width:8px; height:8px; background:#3F2E3F; border-radius:50%;"></div>
                   <div style="position:absolute; top:50%; left:50%; transform:translateX(-50%); width:16px; height:8px; border-bottom:3px solid #3F2E3F; border-radius:50%;"></div>
                </div>
             </div>
             <div style="font-weight:700; color:var(--color-primary-dark); font-size:18px;">천천히 따라오세요!</div>
          </div>
        </div>
      </div>

      <div class="bottom-nav">
        <button class="btn btn-secondary" onclick="location.hash='home'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> 이전으로
        </button>
        <button class="btn btn-primary" onclick="location.hash='kiosk'">
          다음으로 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    `;
  },

  renderSmartphone() {
    return `
      <div style="display: flex; flex-direction: column; align-items: center; height: 100%; position: relative;">
        
        <div style="margin-bottom: 32px; text-align: center;">
          <div class="tooltip float-anim" style="background: var(--color-secondary-light); margin-bottom: 24px;">
             <div style="text-align:center;">
               <div style="color:var(--color-text); font-size:16px; margin-bottom:8px;">동그라미를 오른쪽으로 밀어서</div>
               <div style="font-size:24px; font-weight:700; color:var(--color-primary-dark); text-decoration: underline; text-decoration-color: var(--color-primary); text-underline-offset: 4px;">글자를 키워보세요.</div>
             </div>
             <div class="tooltip-tail" style="background: var(--color-secondary-light); left:50%; transform:translateX(-50%) rotate(45deg); bottom:-8px;"></div>
          </div>
          <div style="display:flex; align-items:center; justify-content:center; gap:8px;">
            <div style="width:32px; height:32px; background:var(--color-primary-dark); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            </div>
            <div style="font-size:16px; font-weight:700;">선생님 '나란히'</div>
          </div>
        </div>

        <!-- Phone Device -->
        <div class="device-phone">
          <div style="height:60px; display:flex; align-items:center; padding:0 20px; font-weight:700; border-bottom:1px solid var(--color-border); background:#FAF3EF;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:16px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            디스플레이 및 글자 크기
          </div>
          <div style="padding: 20px; background: #FAF3EF; height: calc(100% - 60px); display:flex; flex-direction:column; gap:20px; position: relative;">
             
             <div style="font-size:14px; font-weight:bold; color:var(--color-gray);">미리보기</div>
             <div style="background:white; border-radius:16px; padding:20px; border:1px solid var(--color-border); box-shadow:var(--shadow-sm); font-size:16px; line-height:1.6;">
                안녕하세요!<br/>나란히와 함께라면 스마트폰 사용이 어렵지 않아요.
             </div>
             
             <div style="background:white; border-radius:16px; padding:20px; border:1px solid var(--color-border); box-shadow:var(--shadow-sm); font-size:16px; line-height:1.6;">
                <div style="font-size:12px; color:var(--color-gray); margin-bottom:8px;">오늘의 날씨</div>
                맑음, 산책하기 좋은 날씨입니다.
             </div>

             <!-- Slider area mimicking bottom control -->
             <div style="background:white; position:absolute; bottom:0; left:0; right:0; padding:32px 24px; border-top:1px solid var(--color-border); display:flex; align-items:center;">
                <div style="font-size:16px;">가</div>
                <div style="flex:1; margin:0 16px; position:relative; height:6px; background:#E5D5CD; border-radius:3px;">
                   <div style="position:absolute; width:50%; height:100%; background:var(--color-primary-dark); border-radius:3px;"></div>
                   <div class="pulse-anim" style="position:absolute; width:24px; height:24px; background:var(--color-primary-dark); border-radius:50%; top:50%; left:50%; transform:translate(-50%, -50%); display:flex; align-items:center; justify-content:center; cursor:pointer;">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="position:absolute; bottom:-30px; right:-20px;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                   </div>
                </div>
                <div style="font-size:24px; font-weight:bold;">가</div>
             </div>
          </div>
        </div>

        <div class="bottom-nav" style="width: 100%; position: absolute; bottom: 0;">
          <button class="btn btn-secondary" onclick="location.hash='kiosk'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> 이전으로
          </button>
          <button class="btn btn-primary" onclick="location.hash='home'">
            홈으로 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      </div>
    `;
  },

  bindEvents() {
    //
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
