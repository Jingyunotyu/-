// 数据结构
let appData = {
    // 第一阶段数据
    groups: {
        A: {
            upper: [], // 上半区5人
            lower: []  // 下半区5人
        },
        B: {
            upper: [], // 上半区5人
            lower: []  // 下半区5人
        }
    },
    // 抽签配对结果
    teamPairs: {
        team1: [], // A组上半区 + B组下半区
        team2: []  // A组下半区 + B组上半区
    },
    // 第二阶段数据
    roundRobinMatches: {
        team1: [],
        team2: []
    },
    // 排名结果
    standings: {
        team1: [],
        team2: []
    },
    // 第三阶段数据
    finalMatches: [],
    finalRankings: []
};

// DOM 元素
const elements = {
    // 阶段切换
    stage1Tab: document.getElementById('stage1-tab'),
    stage2Tab: document.getElementById('stage2-tab'),
    stage3Tab: document.getElementById('stage3-tab'),
    stage1Content: document.getElementById('stage1-content'),
    stage2Content: document.getElementById('stage2-content'),
    stage3Content: document.getElementById('stage3-content'),
    // 第一阶段元素
    autoFillBtn: document.getElementById('auto-fill-btn'),
    randomDrawBtn: document.getElementById('random-draw-btn'),
    drawResults: document.getElementById('draw-results'),
    team1Results: document.getElementById('team1-results'),
    team2Results: document.getElementById('team2-results'),
    proceedToStage2Btn: document.getElementById('proceed-to-stage2-btn'),
    // 第二阶段元素
    teamTabs: document.querySelectorAll('[data-team]'),
    team1RoundRobin: document.getElementById('team1-round-robin'),
    team2RoundRobin: document.getElementById('team2-round-robin'),
    team1Matches: document.getElementById('team1-matches'),
    team2Matches: document.getElementById('team2-matches'),
    team1Standings: document.getElementById('team1-standings'),
    team2Standings: document.getElementById('team2-standings'),
    team1StandingsContainer: document.getElementById('team1-standings-container'),
    team2StandingsContainer: document.getElementById('team2-standings-container'),
    generateMatchesBtn: document.getElementById('generate-matches-btn'),
    calculateStandingsBtn: document.getElementById('calculate-standings-btn'),
    roundRobinSummary: document.getElementById('round-robin-summary'),
    summaryTeam1Standings: document.getElementById('summary-team1-standings'),
    summaryTeam2Standings: document.getElementById('summary-team2-standings'),
    proceedToStage3Btn: document.getElementById('proceed-to-stage3-btn'),
    // 第三阶段元素
    finalMatchesContainer: document.getElementById('final-matches-container'),
    generateFinalMatchesBtn: document.getElementById('generate-final-matches-btn'),
    finalRankingsContainer: document.getElementById('final-rankings-container'),
    finalRankings: document.getElementById('final-rankings'),
    exportResultsBtn: document.getElementById('export-results-btn'),
    // 模态框
    memberModal: document.getElementById('member-modal'),
    memberForm: document.getElementById('member-form'),
    modalTitle: document.getElementById('modal-title'),
    memberId: document.getElementById('member-id'),
    memberGroup: document.getElementById('member-group'),
    memberZone: document.getElementById('member-zone'),
    memberName: document.getElementById('member-name'),
    closeModalBtn: document.getElementById('close-modal-btn'),
    cancelModalBtn: document.getElementById('cancel-modal-btn'),
    // 比赛结果模态框
    matchResultModal: document.getElementById('match-result-modal'),
    matchResultForm: document.getElementById('match-result-form'),
    matchId: document.getElementById('match-id'),
    matchTeam: document.getElementById('match-team'),
    matchStage: document.getElementById('match-stage'),
    matchTeamsText: document.getElementById('match-teams-text'),
    winTeam1: document.getElementById('win-team1'),
    winTeam2: document.getElementById('win-team2'),
    team1Name: document.getElementById('team1-name'),
    team2Name: document.getElementById('team2-name'),
    gameScore: document.getElementById('game-score'),
    closeResultModalBtn: document.getElementById('close-result-modal-btn'),
    cancelResultModalBtn: document.getElementById('cancel-result-modal-btn'),
    // 通知
    notification: document.getElementById('notification'),
    notificationMessage: document.getElementById('notification-message'),
    notificationIcon: document.getElementById('notification-icon'),
    // 保存和重置
    saveBtn: document.getElementById('save-btn'),
    resetBtn: document.getElementById('reset-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileMenu: document.getElementById('mobile-menu'),
    mobileSaveBtn: document.getElementById('mobile-save-btn'),
    mobileResetBtn: document.getElementById('mobile-reset-btn')
};

// 工具函数
function showNotification(message, type = 'info') {
    elements.notificationMessage.textContent = message;
    
    // 设置图标
    if (type === 'success') {
        elements.notificationIcon.className = 'fa fa-check-circle mt-1 text-success';
    } else if (type === 'error') {
        elements.notificationIcon.className = 'fa fa-exclamation-circle mt-1 text-danger';
    } else if (type === 'warning') {
        elements.notificationIcon.className = 'fa fa-exclamation-triangle mt-1 text-warning';
    } else {
        elements.notificationIcon.className = 'fa fa-info-circle mt-1 text-primary';
    }
    
    // 显示通知
    elements.notification.classList.remove('translate-y-20', 'opacity-0');
    elements.notification.classList.add('translate-y-0', 'opacity-100');
    
    // 3秒后隐藏
    setTimeout(() => {
        elements.notification.classList.remove('translate-y-0', 'opacity-100');
        elements.notification.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

// 生成唯一ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 洗牌算法
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 保存数据到本地存储
function saveData() {
    localStorage.setItem('badmintonTournament', JSON.stringify(appData));
    showNotification('数据保存成功！', 'success');
}

// 从本地存储加载数据
function loadData() {
    const saved = localStorage.getItem('badmintonTournament');
    if (saved) {
        appData = JSON.parse(saved);
        renderAllData();
        showNotification('数据加载成功！', 'success');
    }
}

// 重置数据
function resetData() {
    if (confirm('确定要重置所有数据吗？此操作不可撤销！')) {
        localStorage.removeItem('badmintonTournament');
        appData = {
            groups: {
                A: { upper: [], lower: [] },
                B: { upper: [], lower: [] }
            },
            teamPairs: { team1: [], team2: [] },
            roundRobinMatches: { team1: [], team2: [] },
            standings: { team1: [], team2: [] },
            finalMatches: [],
            finalRankings: []
        };
        renderAllData();
        showNotification('数据已重置！', 'info');
    }
}

// 渲染所有数据
function renderAllData() {
    renderGroups();
    renderDrawResults();
    renderRoundRobinMatches('team1');
    renderRoundRobinMatches('team2');
    renderStandings('team1');
    renderStandings('team2');
    renderSummaryStandings();
    renderFinalMatches();
    renderFinalRankings();
}

// 第一阶段：分组管理
function renderGroups() {
    // 渲染A组上半区
    renderMemberList('A', 'upper');
    // 渲染A组下半区
    renderMemberList('A', 'lower');
    // 渲染B组上半区
    renderMemberList('B', 'upper');
    // 渲染B组下半区
    renderMemberList('B', 'lower');
}

function renderMemberList(group, zone) {
    const container = document.getElementById(`${group}-${zone}`);
    const members = appData.groups[group][zone];
    
    container.innerHTML = '';
    
    if (members.length === 0) {
        container.innerHTML = '<div class="text-gray-400 text-sm italic">暂无成员，请点击添加按钮</div>';
        return;
    }
    
    members.forEach((member, index) => {
        const memberEl = document.createElement('div');
        memberEl.className = 'flex justify-between items-center p-2 border-b border-gray-100 last:border-b-0';
        memberEl.innerHTML = `
            <div class="flex items-center">
                <span class="w-6 h-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium mr-2">${index + 1}</span>
                <span>${member.name}</span>
            </div>
            <div class="flex space-x-1">
                <button class="edit-member-btn text-primary p-1 hover:bg-primary/10 rounded" data-id="${member.id}" data-group="${group}" data-zone="${zone}">
                    <i class="fa fa-pencil"></i>
                </button>
                <button class="delete-member-btn text-danger p-1 hover:bg-danger/10 rounded" data-id="${member.id}" data-group="${group}" data-zone="${zone}">
                    <i class="fa fa-trash"></i>
                </button>
            </div>
        `;
        container.appendChild(memberEl);
    });
    
    // 添加编辑和删除事件监听器
    container.querySelectorAll('.edit-member-btn').forEach(btn => {
        btn.addEventListener('click', handleEditMember);
    });
    
    container.querySelectorAll('.delete-member-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteMember);
    });
}

// 添加成员
function handleAddMember(e) {
    const group = e.target.closest('.add-member-btn').dataset.group;
    const zone = e.target.closest('.add-member-btn').dataset.zone;
    
    // 检查是否已达到5人上限
    if (appData.groups[group][zone].length >= 5) {
        showNotification('该区域已达到5人上限！', 'warning');
        return;
    }
    
    // 重置表单
    elements.modalTitle.textContent = '添加成员';
    elements.memberId.value = '';
    elements.memberGroup.value = group;
    elements.memberZone.value = zone;
    elements.memberName.value = '';
    
    // 显示模态框
    elements.memberModal.classList.remove('hidden');
}

// 编辑成员
function handleEditMember(e) {
    const id = e.target.closest('.edit-member-btn').dataset.id;
    const group = e.target.closest('.edit-member-btn').dataset.group;
    const zone = e.target.closest('.edit-member-btn').dataset.zone;
    
    const member = appData.groups[group][zone].find(m => m.id === id);
    if (member) {
        elements.modalTitle.textContent = '编辑成员';
        elements.memberId.value = member.id;
        elements.memberGroup.value = group;
        elements.memberZone.value = zone;
        elements.memberName.value = member.name;
        
        // 显示模态框
        elements.memberModal.classList.remove('hidden');
    }
}

// 删除成员
function handleDeleteMember(e) {
    const id = e.target.closest('.delete-member-btn').dataset.id;
    const group = e.target.closest('.delete-member-btn').dataset.group;
    const zone = e.target.closest('.delete-member-btn').dataset.zone;
    
    if (confirm('确定要删除该成员吗？')) {
        appData.groups[group][zone] = appData.groups[group][zone].filter(m => m.id !== id);
        renderMemberList(group, zone);
        showNotification('成员删除成功！', 'info');
    }
}

// 保存成员
function handleSaveMember(e) {
    e.preventDefault();
    
    const id = elements.memberId.value;
    const group = elements.memberGroup.value;
    const zone = elements.memberZone.value;
    const name = elements.memberName.value.trim();
    
    if (!name) {
        showNotification('请输入成员姓名！', 'error');
        return;
    }
    
    if (id) {
        // 编辑现有成员
        const memberIndex = appData.groups[group][zone].findIndex(m => m.id === id);
        if (memberIndex !== -1) {
            appData.groups[group][zone][memberIndex].name = name;
            showNotification('成员信息更新成功！', 'success');
        }
    } else {
        // 添加新成员
        appData.groups[group][zone].push({
            id: generateId(),
            name: name
        });
        showNotification('成员添加成功！', 'success');
    }
    
    // 渲染并关闭模态框
    renderMemberList(group, zone);
    elements.memberModal.classList.add('hidden');
}

// 自动填充示例数据
function handleAutoFill() {
    // A组上半区
    appData.groups.A.upper = [
        { id: generateId(), name: 'A1-张三' },
        { id: generateId(), name: 'A2-李四' },
        { id: generateId(), name: 'A3-王五' },
        { id: generateId(), name: 'A4-赵六' },
        { id: generateId(), name: 'A5-钱七' }
    ];
    
    // A组下半区
    appData.groups.A.lower = [
        { id: generateId(), name: 'A6-孙八' },
        { id: generateId(), name: 'A7-周九' },
        { id: generateId(), name: 'A8-吴十' },
        { id: generateId(), name: 'A9-郑十一' },
        { id: generateId(), name: 'A10-王十二' }
    ];
    
    // B组上半区
    appData.groups.B.upper = [
        { id: generateId(), name: 'B1-刘十三' },
        { id: generateId(), name: 'B2-陈十四' },
        { id: generateId(), name: 'B3-杨十五' },
        { id: generateId(), name: 'B4-黄十六' },
        { id: generateId(), name: 'B5-周十七' }
    ];
    
    // B组下半区
    appData.groups.B.lower = [
        { id: generateId(), name: 'B6-吴十八' },
        { id: generateId(), name: 'B7-郑十九' },
        { id: generateId(), name: 'B8-王二十' },
        { id: generateId(), name: 'B9-李二十一' },
        { id: generateId(), name: 'B10-张二十二' }
    ];
    
    renderGroups();
    showNotification('示例数据填充成功！', 'success');
}

// 抽签配对
function handleRandomDraw() {
    // 检查是否所有区域都有5人
    const allFull = 
        appData.groups.A.upper.length === 5 &&
        appData.groups.A.lower.length === 5 &&
        appData.groups.B.upper.length === 5 &&
        appData.groups.B.lower.length === 5;
    
    if (!allFull) {
        showNotification('请确保每组上下半区都有5名成员！', 'error');
        return;
    }
    
    // 随机配对：A组上半区 + B组下半区
    const shuffledAUpper = shuffleArray(appData.groups.A.upper);
    const shuffledBLower = shuffleArray(appData.groups.B.lower);
    
    appData.teamPairs.team1 = shuffledAUpper.map((member, index) => ({
        id: generateId(),
        member1: member,
        member2: shuffledBLower[index],
        group: 'A',
        zone: 'upper'
    }));
    
    // 随机配对：A组下半区 + B组上半区
    const shuffledALower = shuffleArray(appData.groups.A.lower);
    const shuffledBUpper = shuffleArray(appData.groups.B.upper);
    
    appData.teamPairs.team2 = shuffledALower.map((member, index) => ({
        id: generateId(),
        member1: member,
        member2: shuffledBUpper[index],
        group: 'A',
        zone: 'lower'
    }));
    
    renderDrawResults();
    elements.drawResults.classList.remove('hidden');
    showNotification('抽签配对完成！', 'success');
}

function renderDrawResults() {
    // 渲染战队1结果
    elements.team1Results.innerHTML = '';
    appData.teamPairs.team1.forEach((pair, index) => {
        const pairEl = document.createElement('div');
        pairEl.className = 'flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100';
        pairEl.innerHTML = `
            <div class="flex items-center">
                <span class="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-white font-medium mr-3">${index + 1}</span>
                <span class="font-medium">${pair.member1.name}</span>
                <span class="mx-2 text-gray-400">+</span>
                <span class="font-medium">${pair.member2.name}</span>
            </div>
        `;
        elements.team1Results.appendChild(pairEl);
    });
    
    // 渲染战队2结果
    elements.team2Results.innerHTML = '';
    appData.teamPairs.team2.forEach((pair, index) => {
        const pairEl = document.createElement('div');
        pairEl.className = 'flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100';
        pairEl.innerHTML = `
            <div class="flex items-center">
                <span class="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-white font-medium mr-3">${index + 1}</span>
                <span class="font-medium">${pair.member1.name}</span>
                <span class="mx-2 text-gray-400">+</span>
                <span class="font-medium">${pair.member2.name}</span>
            </div>
        `;
        elements.team2Results.appendChild(pairEl);
    });
}

// 切换到第二阶段
function handleProceedToStage2() {
    if (appData.teamPairs.team1.length === 0 || appData.teamPairs.team2.length === 0) {
        showNotification('请先完成抽签配对！', 'error');
        return;
    }
    
    switchToStage(2);
}

// 第二阶段：循环赛管理
function generateRoundRobinMatches(team) {
    const pairs = appData.teamPairs[team];
    const matches = [];
    
    // 生成所有可能的对阵组合
    for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
            matches.push({
                id: generateId(),
                team1: pairs[i],
                team2: pairs[j],
                winner: null,
                score: null,
                played: false
            });
        }
    }
    
    appData.roundRobinMatches[team] = matches;
    renderRoundRobinMatches(team);
    showNotification(`${team === 'team1' ? '战队1' : '战队2'}循环赛对阵生成成功！`, 'success');
}

function renderRoundRobinMatches(team) {
    const container = team === 'team1' ? elements.team1Matches : elements.team2Matches;
    const matches = appData.roundRobinMatches[team];
    
    container.innerHTML = '';
    
    if (matches.length === 0) {
        container.innerHTML = '<div class="text-gray-400 text-sm italic">暂未生成循环赛对阵，请点击生成按钮</div>';
        return;
    }
    
    matches.forEach(match => {
        const matchEl = document.createElement('div');
        matchEl.className = 'bg-white rounded-lg shadow-sm border border-gray-100 p-4';
        
        let resultHtml = '';
        if (match.played) {
            const isTeam1Winner = match.winner === 'team1';
            resultHtml = `
                <div class="mt-2 p-2 bg-light rounded">
                    <div class="flex justify-between items-center">
                        <span class="font-medium ${isTeam1Winner ? 'text-success' : ''}">${match.team1.member1.name} + ${match.team1.member2.name}</span>
                        <span class="font-bold">${match.score}</span>
                        <span class="font-medium ${!isTeam1Winner ? 'text-success' : ''}">${match.team2.member1.name} + ${match.team2.member2.name}</span>
                    </div>
                    <div class="text-sm text-gray-500 mt-1 text-right">
                        ${isTeam1Winner ? `${match.team1.member1.name} + ${match.team1.member2.name} 胜` : `${match.team2.member1.name} + ${match.team2.member2.name} 胜`}
                    </div>
                </div>
            `;
        }
        
        matchEl.innerHTML = `
            <div class="flex justify-between items-center">
                <div class="flex-1">
                    <div class="flex items-center">
                        <span class="w-6 h-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium mr-2">vs</span>
                        <span>${match.team1.member1.name} + ${match.team1.member2.name}</span>
                    </div>
                    <div class="flex items-center mt-1">
                        <span class="w-6 h-6 flex items-center justify-center rounded-full bg-secondary/10 text-secondary text-xs font-medium mr-2">vs</span>
                        <span>${match.team2.member1.name} + ${match.team2.member2.name}</span>
                    </div>
                </div>
                ${!match.played ? `
                    <button class="record-result-btn bg-primary text-white px-3 py-1 rounded flex items-center" 
                        data-id="${match.id}" data-team="${team}" data-stage="round-robin">
                        <i class="fa fa-edit mr-1"></i>
                        记录结果
                    </button>
                ` : ''}
            </div>
            ${resultHtml}
        `;
        
        container.appendChild(matchEl);
    });
    
    // 添加记录结果事件监听器
    container.querySelectorAll('.record-result-btn').forEach(btn => {
        btn.addEventListener('click', handleRecordResult);
    });
}

function handleRecordResult(e) {
    // 阻止事件冒泡，防止点击时触发其他事件
    e.stopPropagation();
    const id = e.target.closest('.record-result-btn').dataset.id;
    const team = e.target.closest('.record-result-btn').dataset.team;
    const stage = e.target.closest('.record-result-btn').dataset.stage;
    
    let match;
    if (stage === 'round-robin') {
        match = appData.roundRobinMatches[team].find(m => m.id === id);
    } else if (stage === 'final') {
        match = appData.finalMatches.find(m => m.id === id);
    }
    
    if (match) {
        elements.matchId.value = match.id;
        elements.matchTeam.value = team;
        elements.matchStage.value = stage;
        
        // 根据不同阶段使用正确的数据结构
        let team1Member1, team1Member2, team2Member1, team2Member2;
        if (stage === 'final') {
            // 排名赛使用pair属性
            team1Member1 = match.team1.pair.member1.name;
            team1Member2 = match.team1.pair.member2.name;
            team2Member1 = match.team2.pair.member1.name;
            team2Member2 = match.team2.pair.member2.name;
        } else {
            // 循环赛直接访问member属性
            team1Member1 = match.team1.member1.name;
            team1Member2 = match.team1.member2.name;
            team2Member1 = match.team2.member1.name;
            team2Member2 = match.team2.member2.name;
        }
        
        elements.matchTeamsText.textContent = `${team1Member1} + ${team1Member2} VS ${team2Member1} + ${team2Member2}`;
        elements.team1Name.textContent = `${team1Member1} + ${team1Member2}`;
        elements.team2Name.textContent = `${team2Member1} + ${team2Member2}`;
        elements.gameScore.value = match.score || '';
        
        // 重置单选按钮
        elements.winTeam1.checked = false;
        elements.winTeam2.checked = false;
        
        // 显示模态框
        elements.matchResultModal.classList.remove('hidden');
    }
}

function handleSaveMatchResult(e) {
    e.preventDefault();
    
    const id = elements.matchId.value;
    const team = elements.matchTeam.value;
    const stage = elements.matchStage.value;
    const winner = document.querySelector('input[name="winner"]:checked')?.value;
    const score = elements.gameScore.value.trim();
    
    if (!winner) {
        showNotification('请选择获胜队伍！', 'error');
        return;
    }
    
    if (!score) {
        showNotification('请输入比分！', 'error');
        return;
    }
    
    let match;
    if (stage === 'round-robin') {
        match = appData.roundRobinMatches[team].find(m => m.id === id);
    } else if (stage === 'final') {
        match = appData.finalMatches.find(m => m.id === id);
    }
    
    if (match) {
        match.winner = winner;
        match.score = score;
        match.played = true;
        
        if (stage === 'round-robin') {
            renderRoundRobinMatches(team);
        } else if (stage === 'final') {
            renderFinalMatches();
            calculateFinalRankings();
        }
        
        showNotification('比赛结果记录成功！', 'success');
    }
    
    // 关闭模态框
    elements.matchResultModal.classList.add('hidden');
}

function calculateStandings(team) {
    const matches = appData.roundRobinMatches[team];
    const pairs = appData.teamPairs[team];
    
    // 初始化积分表
    const pointsTable = pairs.map(pair => ({
        pair: pair,
        wins: 0,
        losses: 0,
        points: 0
    }));
    
    // 计算积分
    matches.forEach(match => {
        if (match.played) {
            const winnerPair = match.winner === 'team1' ? match.team1 : match.team2;
            const loserPair = match.winner === 'team1' ? match.team2 : match.team1;
            
            // 更新获胜方积分
            const winnerIndex = pointsTable.findIndex(p => p.pair.id === winnerPair.id);
            if (winnerIndex !== -1) {
                pointsTable[winnerIndex].wins += 1;
                pointsTable[winnerIndex].points += 2; // 胜一场得2分
            }
            
            // 更新失败方积分
            const loserIndex = pointsTable.findIndex(p => p.pair.id === loserPair.id);
            if (loserIndex !== -1) {
                pointsTable[loserIndex].losses += 1;
                pointsTable[loserIndex].points += 1; // 负一场得1分
            }
        }
    });
    
    // 排序：先按积分降序，再按胜场数降序
    pointsTable.sort((a, b) => {
        if (a.points !== b.points) {
            return b.points - a.points;
        }
        return b.wins - a.wins;
    });
    
    // 保存排名结果
    appData.standings[team] = pointsTable;
    renderStandings(team);
    
    // 检查是否两个战队都已计算排名
    if (appData.standings.team1.length > 0 && appData.standings.team2.length > 0) {
        renderSummaryStandings();
        elements.roundRobinSummary.classList.remove('hidden');
    }
    
    showNotification(`${team === 'team1' ? '战队1' : '战队2'}排名计算完成！`, 'success');
}

function renderStandings(team) {
    const container = team === 'team1' ? elements.team1Standings : elements.team2Standings;
    const standingsContainer = team === 'team1' ? elements.team1StandingsContainer : elements.team2StandingsContainer;
    const standings = appData.standings[team];
    
    if (standings.length === 0) {
        container.innerHTML = '';
        standingsContainer.style.display = 'none';
        return;
    }
    
    container.innerHTML = `
        <div class="grid grid-cols-5 bg-gray-50 text-gray-600 text-sm font-medium p-2 border-b border-gray-200">
            <div>排名</div>
            <div>组合</div>
            <div>胜</div>
            <div>负</div>
            <div>积分</div>
        </div>
    `;
    
    standings.forEach((item, index) => {
        const standingEl = document.createElement('div');
        standingEl.className = `grid grid-cols-5 p-2 border-b border-gray-100 ${index < 3 ? 'bg-light' : ''}`;
        standingEl.innerHTML = `
            <div class="font-medium">${index + 1}</div>
            <div class="text-sm">${item.pair.member1.name} + ${item.pair.member2.name}</div>
            <div>${item.wins}</div>
            <div>${item.losses}</div>
            <div class="font-semibold">${item.points}</div>
        `;
        container.appendChild(standingEl);
    });
    
    standingsContainer.style.display = 'block';
}

function renderSummaryStandings() {
    // 渲染战队1摘要排名
    elements.summaryTeam1Standings.innerHTML = '';
    appData.standings.team1.forEach((item, index) => {
        const standingEl = document.createElement('div');
        standingEl.className = `flex justify-between items-center p-2 ${index < 3 ? 'bg-light' : ''}`;
        standingEl.innerHTML = `
            <div class="flex items-center">
                <span class="w-6 h-6 flex items-center justify-center rounded-full ${index === 0 ? 'bg-warning text-white' : index === 1 ? 'bg-gray-300 text-gray-800' : index === 2 ? 'bg-amber-700 text-white' : 'bg-gray-200 text-gray-700'} font-medium mr-2">${index + 1}</span>
                <span class="text-sm">${item.pair.member1.name} + ${item.pair.member2.name}</span>
            </div>
            <div class="font-semibold">${item.points}分</div>
        `;
        elements.summaryTeam1Standings.appendChild(standingEl);
    });
    
    // 渲染战队2摘要排名
    elements.summaryTeam2Standings.innerHTML = '';
    appData.standings.team2.forEach((item, index) => {
        const standingEl = document.createElement('div');
        standingEl.className = `flex justify-between items-center p-2 ${index < 3 ? 'bg-light' : ''}`;
        standingEl.innerHTML = `
            <div class="flex items-center">
                <span class="w-6 h-6 flex items-center justify-center rounded-full ${index === 0 ? 'bg-warning text-white' : index === 1 ? 'bg-gray-300 text-gray-800' : index === 2 ? 'bg-amber-700 text-white' : 'bg-gray-200 text-gray-700'} font-medium mr-2">${index + 1}</span>
                <span class="text-sm">${item.pair.member1.name} + ${item.pair.member2.name}</span>
            </div>
            <div class="font-semibold">${item.points}分</div>
        `;
        elements.summaryTeam2Standings.appendChild(standingEl);
    });
}

// 切换到第三阶段
function handleProceedToStage3() {
    if (appData.standings.team1.length === 0 || appData.standings.team2.length === 0) {
        showNotification('请先完成两个战队的排名计算！', 'error');
        return;
    }
    
    switchToStage(3);
}

// 第三阶段：最终排名赛管理
function generateFinalMatches() {
    const finalMatches = [];
    
    // 生成5场交叉对阵
    for (let i = 0; i < 5; i++) {
        finalMatches.push({
            id: generateId(),
            rank: i + 1,
            team1: appData.standings.team1[i],
            team2: appData.standings.team2[i],
            winner: null,
            score: null,
            played: false
        });
    }
    
    appData.finalMatches = finalMatches;
    renderFinalMatches();
    showNotification('最终排名赛对阵生成成功！', 'success');
}

function renderFinalMatches() {
    elements.finalMatchesContainer.innerHTML = '';
    
    if (appData.finalMatches.length === 0) {
        elements.finalMatchesContainer.innerHTML = '<div class="text-gray-400 text-sm italic">暂未生成最终排名赛对阵，请点击生成按钮</div>';
        return;
    }
    
    appData.finalMatches.forEach(match => {
        const matchEl = document.createElement('div');
        matchEl.className = 'bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4';
        
        let resultHtml = '';
        if (match.played) {
            const isTeam1Winner = match.winner === 'team1';
            resultHtml = `
                <div class="mt-2 p-2 bg-light rounded">
                    <div class="flex justify-between items-center">
                        <span class="font-medium ${isTeam1Winner ? 'text-success' : ''}">${match.team1.pair.member1.name} + ${match.team1.pair.member2.name}</span>
                        <span class="font-bold">${match.score}</span>
                        <span class="font-medium ${!isTeam1Winner ? 'text-success' : ''}">${match.team2.pair.member1.name} + ${match.team2.pair.member2.name}</span>
                    </div>
                    <div class="text-sm text-gray-500 mt-1 text-right">
                        ${isTeam1Winner ? `${match.team1.pair.member1.name} + ${match.team1.pair.member2.name} 胜` : `${match.team2.pair.member1.name} + ${match.team2.pair.member2.name} 胜`}
                    </div>
                </div>
            `;
        }
        
        matchEl.innerHTML = `
            <div class="flex justify-between items-center">
                <div>
                    <h4 class="font-bold text-primary mb-2">第${match.rank}名争夺战</h4>
                    <div class="flex-1">
                        <div class="flex items-center">
                            <span class="w-6 h-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium mr-2">1</span>
                            <span>${match.team1.pair.member1.name} + ${match.team1.pair.member2.name} (战队1第${match.team1.pair.id})</span>
                        </div>
                        <div class="flex items-center mt-1">
                            <span class="w-6 h-6 flex items-center justify-center rounded-full bg-secondary/10 text-secondary text-xs font-medium mr-2">2</span>
                            <span>${match.team2.pair.member1.name} + ${match.team2.pair.member2.name} (战队2第${match.team2.pair.id})</span>
                        </div>
                    </div>
                </div>
                ${!match.played ? `
                    <button class="record-result-btn bg-primary text-white px-3 py-1 rounded flex items-center" 
                        data-id="${match.id}" data-team="" data-stage="final">
                        <i class="fa fa-edit mr-1"></i>
                        记录结果
                    </button>
                ` : ''}
            </div>
            ${resultHtml}
        `;
        
        elements.finalMatchesContainer.appendChild(matchEl);
    });
    
    // 添加记录结果事件监听器
    elements.finalMatchesContainer.querySelectorAll('.record-result-btn').forEach(btn => {
        btn.addEventListener('click', handleRecordResult);
    });
}

function calculateFinalRankings() {
    // 检查是否所有比赛都已完成
    const allPlayed = appData.finalMatches.every(match => match.played);
    
    if (!allPlayed) {
        return; // 还有比赛未完成，不计算最终排名
    }
    
    const rankings = [];
    
    appData.finalMatches.forEach(match => {
        const winnerPair = match.winner === 'team1' ? match.team1 : match.team2;
        const loserPair = match.winner === 'team1' ? match.team2 : match.team1;
        
        // 根据对阵排名确定最终名次
        const winnerRank = (match.rank - 1) * 2 + 1;
        const loserRank = (match.rank - 1) * 2 + 2;
        
        rankings.push({
            rank: winnerRank,
            pair: winnerPair.pair,
            team: match.winner === 'team1' ? 1 : 2,
            score: match.score
        });
        
        rankings.push({
            rank: loserRank,
            pair: loserPair.pair,
            team: match.winner === 'team1' ? 2 : 1,
            score: match.score
        });
    });
    
    // 按最终排名排序
    rankings.sort((a, b) => a.rank - b.rank);
    
    appData.finalRankings = rankings;
    renderFinalRankings();
    elements.finalRankingsContainer.classList.remove('hidden');
}

function renderFinalRankings() {
    elements.finalRankings.innerHTML = '';
    
    if (appData.finalRankings.length === 0) {
        return;
    }
    
    elements.finalRankings.innerHTML = `
        <div class="grid grid-cols-4 md:grid-cols-5 bg-gray-50 text-gray-600 text-sm font-medium p-2 border-b border-gray-200">
            <div>最终排名</div>
            <div>组合</div>
            <div>所属战队</div>
            <div class="hidden md:block">积分</div>
            <div>比赛结果</div>
        </div>
    `;
    
    appData.finalRankings.forEach(item => {
        const rankingEl = document.createElement('div');
        rankingEl.className = `grid grid-cols-4 md:grid-cols-5 p-2 border-b border-gray-100 ${item.rank <= 3 ? 'bg-light' : ''}`;
        
        let medalClass = '';
        if (item.rank === 1) medalClass = 'bg-warning text-white';
        else if (item.rank === 2) medalClass = 'bg-gray-300 text-gray-800';
        else if (item.rank === 3) medalClass = 'bg-amber-700 text-white';
        
        rankingEl.innerHTML = `
            <div class="font-medium">
                <span class="w-6 h-6 flex items-center justify-center rounded-full ${medalClass} font-bold">${item.rank}</span>
            </div>
            <div class="text-sm">${item.pair.member1.name} + ${item.pair.member2.name}</div>
            <div>战队${item.team}</div>
            <div class="hidden md:block">${appData.standings[`team${item.team}`].find(s => s.pair.id === item.pair.id)?.points || 0}</div>
            <div class="text-xs text-gray-500">${item.score}</div>
        `;
        
        elements.finalRankings.appendChild(rankingEl);
    });
}

function exportResults() {
    // 创建结果文本
    let resultsText = '羽毛球双打比赛最终结果\n\n';
    resultsText += '一、分组情况\n';
    resultsText += '1. A组\n';
    resultsText += '   上半区：' + appData.groups.A.upper.map(m => m.name).join(', ') + '\n';
    resultsText += '   下半区：' + appData.groups.A.lower.map(m => m.name).join(', ') + '\n';
    resultsText += '2. B组\n';
    resultsText += '   上半区：' + appData.groups.B.upper.map(m => m.name).join(', ') + '\n';
    resultsText += '   下半区：' + appData.groups.B.lower.map(m => m.name).join(', ') + '\n\n';
    
    resultsText += '二、抽签配对结果\n';
    resultsText += '1. 战队1（A组上半区 + B组下半区）\n';
    appData.teamPairs.team1.forEach((pair, index) => {
        resultsText += `   ${index + 1}. ${pair.member1.name} + ${pair.member2.name}\n`;
    });
    resultsText += '2. 战队2（A组下半区 + B组上半区）\n';
    appData.teamPairs.team2.forEach((pair, index) => {
        resultsText += `   ${index + 1}. ${pair.member1.name} + ${pair.member2.name}\n`;
    });
    resultsText += '\n';
    
    resultsText += '三、循环赛排名\n';
    resultsText += '1. 战队1排名\n';
    appData.standings.team1.forEach((item, index) => {
        resultsText += `   ${index + 1}. ${item.pair.member1.name} + ${item.pair.member2.name} - 胜${item.wins}负${item.losses}，积分${item.points}\n`;
    });
    resultsText += '2. 战队2排名\n';
    appData.standings.team2.forEach((item, index) => {
        resultsText += `   ${index + 1}. ${item.pair.member1.name} + ${item.pair.member2.name} - 胜${item.wins}负${item.losses}，积分${item.points}\n`;
    });
    resultsText += '\n';
    
    resultsText += '四、最终排名\n';
    appData.finalRankings.forEach(item => {
        resultsText += `   ${item.rank}. ${item.pair.member1.name} + ${item.pair.member2.name}（战队${item.team}）\n`;
    });
    
    // 创建下载链接
    const blob = new Blob([resultsText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '羽毛球比赛结果.txt';
    a.click();
    
    // 清理
    URL.revokeObjectURL(url);
    showNotification('比赛结果导出成功！', 'success');
}

// 切换阶段
function switchToStage(stage) {
    // 隐藏所有阶段内容
    document.querySelectorAll('.stage-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // 重置所有标签样式
    document.querySelectorAll('[data-stage]').forEach(tab => {
        tab.classList.remove('tab-active');
        tab.classList.add('text-gray-500');
    });
    
    // 显示选中的阶段
    if (stage === 1) {
        elements.stage1Content.classList.remove('hidden');
        elements.stage1Tab.classList.add('tab-active');
        elements.stage1Tab.classList.remove('text-gray-500');
    } else if (stage === 2) {
        elements.stage2Content.classList.remove('hidden');
        elements.stage2Tab.classList.add('tab-active');
        elements.stage2Tab.classList.remove('text-gray-500');
    } else if (stage === 3) {
        elements.stage3Content.classList.remove('hidden');
        elements.stage3Tab.classList.add('tab-active');
        elements.stage3Tab.classList.remove('text-gray-500');
    }
}

// 切换战队标签
function switchTeamTab(e) {
    const team = e.target.dataset.team;
    
    // 重置所有标签样式
    document.querySelectorAll('[data-team]').forEach(tab => {
        tab.classList.remove('team-tab-active');
        tab.classList.remove('text-primary');
        tab.classList.add('text-gray-500');
    });
    
    // 隐藏所有战队内容
    document.querySelectorAll('.team-round-robin').forEach(content => {
        content.classList.add('hidden');
    });
    
    // 显示选中的战队内容
    e.target.classList.add('team-tab-active');
    e.target.classList.add('text-primary');
    e.target.classList.remove('text-gray-500');
    
    if (team === '1') {
        elements.team1RoundRobin.classList.remove('hidden');
    } else if (team === '2') {
        elements.team2RoundRobin.classList.remove('hidden');
    }
}

// 初始化事件监听器
function initEventListeners() {
    // 初始化所有事件监听器
    
    // 触摸设备优化：防止点击延迟
    if ('ontouchstart' in document.documentElement) {
        document.addEventListener('touchstart', function() {}, true);
    }
    
    // 模态框触摸关闭支持
    elements.matchResultModal.addEventListener('click', function(e) {
        if (e.target === elements.matchResultModal) {
            elements.matchResultModal.classList.add('hidden');
        }
    });
    
    elements.memberModal.addEventListener('click', function(e) {
        if (e.target === elements.memberModal) {
            elements.memberModal.classList.add('hidden');
        }
    });
    
    // 禁止模态框内容区域的点击事件冒泡到背景
    const modalContents = [
        elements.memberForm.closest('div'),
        elements.matchResultForm.closest('div')
    ];
    
    modalContents.forEach(content => {
        if (content) {
            content.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    });
    
    // 添加成员按钮
    document.querySelectorAll('.add-member-btn').forEach(btn => {
        btn.addEventListener('click', handleAddMember);
    });
    
    // 模态框事件
    elements.memberForm.addEventListener('submit', handleSaveMember);
    elements.closeModalBtn.addEventListener('click', () => elements.memberModal.classList.add('hidden'));
    elements.cancelModalBtn.addEventListener('click', () => elements.memberModal.classList.add('hidden'));
    
    // 比赛结果模态框事件
    elements.matchResultForm.addEventListener('submit', handleSaveMatchResult);
    elements.closeResultModalBtn.addEventListener('click', () => elements.matchResultModal.classList.add('hidden'));
    elements.cancelResultModalBtn.addEventListener('click', () => elements.matchResultModal.classList.add('hidden'));
    
    // 第一阶段按钮
    elements.autoFillBtn.addEventListener('click', handleAutoFill);
    elements.randomDrawBtn.addEventListener('click', handleRandomDraw);
    elements.proceedToStage2Btn.addEventListener('click', handleProceedToStage2);
    
    // 第二阶段按钮
    elements.teamTabs.forEach(tab => {
        tab.addEventListener('click', switchTeamTab);
    });
    elements.generateMatchesBtn.addEventListener('click', () => {
        const activeTeam = document.querySelector('.team-tab-active').dataset.team;
        generateRoundRobinMatches(`team${activeTeam}`);
    });
    elements.calculateStandingsBtn.addEventListener('click', () => {
        const activeTeam = document.querySelector('.team-tab-active').dataset.team;
        calculateStandings(`team${activeTeam}`);
    });
    elements.proceedToStage3Btn.addEventListener('click', handleProceedToStage3);
    
    // 第三阶段按钮
    elements.generateFinalMatchesBtn.addEventListener('click', generateFinalMatches);
    elements.exportResultsBtn.addEventListener('click', exportResults);
    
    // 阶段切换
    elements.stage1Tab.addEventListener('click', () => switchToStage(1));
    elements.stage2Tab.addEventListener('click', () => switchToStage(2));
    elements.stage3Tab.addEventListener('click', () => switchToStage(3));
    
    // 保存和重置
    elements.saveBtn.addEventListener('click', saveData);
    elements.resetBtn.addEventListener('click', resetData);
    
    // 移动端菜单
    elements.mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        elements.mobileMenu.classList.toggle('hidden');
    });
    
    // 点击页面其他地方关闭移动端菜单
    document.addEventListener('click', () => {
        if (!elements.mobileMenu.classList.contains('hidden')) {
            elements.mobileMenu.classList.add('hidden');
        }
    });
    
    // 防止点击菜单本身关闭菜单
    elements.mobileMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    elements.mobileSaveBtn.addEventListener('click', () => {
        saveData();
        elements.mobileMenu.classList.add('hidden');
    });
    elements.mobileResetBtn.addEventListener('click', () => {
        resetData();
        elements.mobileMenu.classList.add('hidden');
    });
    
    // 点击模态框外部关闭
    elements.memberModal.addEventListener('click', (e) => {
        if (e.target === elements.memberModal) {
            elements.memberModal.classList.add('hidden');
        }
    });
    
    elements.matchResultModal.addEventListener('click', (e) => {
        if (e.target === elements.matchResultModal) {
            elements.matchResultModal.classList.add('hidden');
        }
    });
}

// 初始化应用
function initApp() {
    initEventListeners();
    loadData();
    switchToStage(1);
    
    // 添加CSS样式
    const style = document.createElement('style');
    style.textContent = `
        .team-tab-active {
            @apply border-b-2 border-primary text-primary font-semibold;
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    `;
    document.head.appendChild(style);
}

// 启动应用
window.addEventListener('DOMContentLoaded', initApp);