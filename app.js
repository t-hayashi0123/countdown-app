// (TODAY'S_MESSAGE removed)

// ストレージキー
const STORAGE_KEY = 'countdown_exams';

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    loadExams();
    updateDisplay();
    setupFormListener();
    setupToggleListener();
    // 1分ごとに更新
    setInterval(updateDisplay, 60000);
});

// フォームリスナー設定
function setupFormListener() {
    const form = document.getElementById('examForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addExam();
    });
}

// トグルリスナー設定
function setupToggleListener() {
    const toggleBtn = document.getElementById('toggleFormBtn');
    const formSection = document.getElementById('formSection');
    
    if (!toggleBtn || !formSection) return;
    toggleBtn.addEventListener('click', function() {
        toggleForm();
    });
}

// グローバルなトグル関数（onclickフォールバック用）
function toggleForm() {
    var toggleBtn = document.getElementById('toggleFormBtn');
    var formSection = document.getElementById('formSection');
    if (!toggleBtn || !formSection) return;
    var current = window.getComputedStyle(formSection).display;
    var isHidden = current === 'none';
    formSection.style.display = isHidden ? 'block' : 'none';
    // 矢印は表示時に下向き、非表示時は右向き
    toggleBtn.textContent = isHidden ? '登録フォーム ▼' : '登録フォーム ▶';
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

// カウントダウン表示を更新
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
    
    // 最初の2個を表示
    const displayExams = activeExams.slice(0, 2);
    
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
    
    // カウントダウン計算
    const diff = examDate - today;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    const isPassed = diff < 0;
    
    const dateWithDay = formatExamDateWithDay(exam.date);
    
    card.innerHTML = `
        <div class="countdown-date">${dateWithDay}</div>
        <div class="countdown-exam-name">${exam.name}</div>
        <div class="countdown-timer ${isPassed ? 'countdown-passed' : ''}">
            <div class="countdown-unit">
                <div class="countdown-number">${Math.max(0, days)}</div>
                <div class="countdown-label">日</div>
            </div>
            <div class="countdown-unit">
                <div class="countdown-number">${Math.max(0, hours)}</div>
                <div class="countdown-label">時</div>
            </div>
            <div class="countdown-unit">
                <div class="countdown-number">${Math.max(0, minutes)}</div>
                <div class="countdown-label">分</div>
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
// (TODAY'S_MESSAGE functions removed)
