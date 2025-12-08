// (TODAY'S_MESSAGE removed)

// ストレージキー
const STORAGE_KEY = 'countdown_exams';

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    loadExams();
    updateTodayDate();
    updateTodayTime();
    updateDisplay();
    setupFormListener();
    // 1分ごとに更新（時刻は分単位で更新）
    setInterval(() => {
        updateTodayTime();
        updateDisplay();
        updateTodayDate();
    }, 60000);
});

// フォームリスナー設定
function setupFormListener() {
    const form = document.getElementById('examForm');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addExam();
    });
}

// 試験を追加
function addExam() {
    const dateInput = document.getElementById('examDate');
    const nameInput = document.getElementById('examName');
    
    const date = dateInput.value;
    const name = nameInput.value;
    
    if (!date || !name) {
        alert('試験日と試験名を入力してください');
        return;
    }
    
    // 既存の試験を取得
    let exams = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    // 最大10個チェック
    if (exams.length >= 10) {
        alert('試験は最大10個まで登録できます');
        return;
    }
    
    // 重複チェック
    if (exams.some(e => e.date === date && e.name === name)) {
        alert('同じ試験日・試験名は登録できません');
        return;
    }
    
    // 新規試験を追加
    exams.push({
        date: date,
        name: name,
        id: Date.now()
    });
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
    dateInput.value = '';
    nameInput.value = '';
    loadExams();
    updateDisplay();
}

// 試験を削除
function deleteExam(id) {
    let exams = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    exams = exams.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
    loadExams();
    updateDisplay();
}

// 試験を読み込んで一覧を更新
function loadExams() {
    const exams = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const examList = document.getElementById('registeredExams');
    const examCount = document.getElementById('examCount');
    
    if (!examList || !examCount) return;
    
    examCount.textContent = exams.length;
    examList.innerHTML = '';
    
    exams.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    exams.forEach(exam => {
        const li = document.createElement('li');
        const dateWithDay = formatExamDateWithDay(exam.date);
        li.innerHTML = `
            <span>${dateWithDay} - ${exam.name}</span>
            <button class="btn-delete" onclick="deleteExam(${exam.id})">削除</button>
        `;
        examList.appendChild(li);
    });
}
function updateDisplay() {
    const exams = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const container = document.getElementById('countdownContainer');
    
    if (exams.length === 0) {
        container.innerHTML = '<p>試験を登録すると、カウントダウンが表示されます</p>';
        return;
    }
    
    // 日付でソート
    exams.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // 今日の日付を取得
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 期限が過ぎていない試験のみをフィルタリング
    const activeExams = exams.filter(exam => {
        const examDate = new Date(exam.date);
        return examDate >= today;
    });
    
    // 最初の4個を表示（2列 x 2段）
    const displayExams = activeExams.slice(0, 4);
    
    container.innerHTML = '';
    
    if (displayExams.length === 0) {
        container.innerHTML = '<p>全ての試験が終了しました。お疲れ様でした！</p>';
        return;
    }
    
    displayExams.forEach(exam => {
        const card = createCountdownCard(exam);
        container.appendChild(card);
    });
    
}

// カウントダウンカードを作成
function createCountdownCard(exam) {
    const card = document.createElement('div');
    card.className = 'countdown-card';
    
    const examDate = new Date(exam.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // カウントダウン計算（日数のみ）
    const diff = examDate - today;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    const isPassed = diff < 0;
    
    const dateWithDay = formatExamDateWithDay(exam.date);
    
    card.innerHTML = `
        <div class="countdown-date">${dateWithDay}</div>
        <div class="countdown-exam-name">${exam.name}</div>
        <div class="countdown-timer ${isPassed ? 'countdown-passed' : ''}">
            <div class="countdown-unit">
                <div class="countdown-label">後</div>
                <div class="countdown-number">${Math.max(0, days)}</div>
                <div class="countdown-label">日</div>
            </div>
        </div>
    `;
    
    return card;
}

// 曜日を取得
function getDayOfWeek(date) {
    const days = ['日', '月', '火', '水', '木', '金', '土'];
    return days[date.getDay()];
}

// 今日の日付を表示（曜日付き）
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dayOfWeek = getDayOfWeek(date);
    return `${year}-${month}-${day} (${dayOfWeek})`;
}

// 試験日と曜日を表示（登録済み試験用）
function formatExamDateWithDay(dateStr) {
    const date = new Date(dateStr);
    const dayOfWeek = getDayOfWeek(date);
    return `${dateStr} (${dayOfWeek})`;
}

// 今日の日付を表示エリアに反映
function updateTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dayOfWeek = getDayOfWeek(today);
    const todayDateText = document.getElementById('todayDateText');
    const todayDateElement = document.getElementById('todayDate');
    const text = `${year}-${month}-${day} (${dayOfWeek})`;
    console.log('[debug] updateTodayDate ->', text);
    if (todayDateText) {
        todayDateText.textContent = text;
    } else if (todayDateElement) {
        todayDateElement.textContent = text;
    } else {
        console.warn('[debug] updateTodayDate: no target element found');
    }
}

// 今日の時刻（HH:MM、秒なし）を反映
function updateTodayTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeEl = document.getElementById('todayTime');
    const text = `${hours}:${minutes}`;
    console.log('[debug] updateTodayTime ->', text, 'elementExists=', !!timeEl);
    if (timeEl) {
        timeEl.textContent = text;
    } else {
        console.warn('[debug] updateTodayTime: #todayTime not found');
    }
}
// (TODAY'S_MESSAGE functions removed)
