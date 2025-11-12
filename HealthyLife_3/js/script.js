document.addEventListener("DOMContentLoaded", () => {
  const currentPage = location.pathname.split("/").pop() || "index.html";

  // Ensure footer shows team info (non-personal) to satisfy assignment requirement
  const footer = document.querySelector("footer");
  if (footer && !document.getElementById("a6-team")) {
    const p = document.createElement("p");
    p.id = "a6-team";
    p.className = "mb-0 small text-muted";
    p.textContent = "Team: Healthy Life";
    footer.appendChild(p);
  }


  if (currentPage === "contact.html") {
    const form = document.querySelector("form.needs-validation");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");
        form.querySelectorAll(".text-danger").forEach(el => el.remove());
        function showError(field, text) {
          const div = document.createElement("div");
          div.className = "text-danger small mt-1";
          div.textContent = text;
          field.after(div);
          valid = false;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (name.value.trim() === "") showError(name, "Please enter your name");
        if (!emailPattern.test(email.value)) showError(email, "Invalid email address");
        if (message.value.trim().length < 10) showError(message, "Message must be at least 10 characters");
        if (valid) {
          alert("✅ Thank you! Your message has been submitted.");
          form.reset();
        }
      });
    }
  }

  if (currentPage === "mental.html") {
    const todoSection = document.getElementById("todo-section");
    const hasA5DomBlock = !!document.getElementById("mw-list");
    if (todoSection && !hasA5DomBlock) {
      todoSection.innerHTML = `
        <h3 class="text-center text-warning mb-3">My Daily Habits</h3>
        <div class="input-group mb-3">
          <input id="todo-input" type="text" class="form-control" placeholder="Add a new habit...">
          <button id="add-btn" class="btn btn-warning text-dark fw-semibold">Add</button>
        </div>
        <ul id="todo-list" class="list-group"></ul>
      `;
      const input = document.getElementById("todo-input");
      const list = document.getElementById("todo-list");
      const addBtn = document.getElementById("add-btn");
      function addTask() {
        const text = input.value.trim();
        if (!text) {
          alert("Please enter a habit or goal!");
          return;
        }
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
          <span>${text}</span>
          <div>
            <button class="btn btn-sm btn-success me-1 complete">✔</button>
            <button class="btn btn-sm btn-danger delete">✖</button>
          </div>
        `;
        list.appendChild(li);
        input.value = "";
      }
      list.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete")) {
          e.target.closest("li").remove();
        } else if (e.target.classList.contains("complete")) {
          const span = e.target.closest("li").querySelector("span");
          span.style.textDecoration = "line-through";
          span.style.color = "gray";
        }
      });
      addBtn.addEventListener("click", addTask);
    }
  }

  if (currentPage === "fitness.html") {
    const fitnessPage = document.querySelector("main.container");
    if (fitnessPage) {
      const sortSection = document.createElement("section");
      sortSection.id = "sort-section";
      sortSection.className = "card shadow-sm p-4 mt-4";
      sortSection.innerHTML = `
        <h3 class="text-center text-warning mb-3">Number Sorting Tool</h3>
        <p>Enter numbers separated by commas:</p>
        <input id="numbers-input" class="form-control mb-2" placeholder="e.g. 45, 12, 78, 3, 9">
        <div class="text-center mb-3">
          <button id="asc-btn" class="btn btn-success me-2">Sort Ascending</button>
          <button id="desc-btn" class="btn btn-danger">Sort Descending</button>
        </div>
        <p class="text-center fw-semibold">Result: <span id="result"></span></p>
      `;
      fitnessPage.appendChild(sortSection);
      const input = document.getElementById("numbers-input");
      const result = document.getElementById("result");
      function sortNumbers(order = "asc") {
        const nums = input.value.split(",").map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
        if (nums.length === 0) {
          alert("Please enter valid numbers separated by commas.");
          return;
        }
        nums.sort((a, b) => (order === "asc" ? a - b : b - a));
        result.textContent = nums.join(", ");
      }
      document.getElementById("asc-btn").addEventListener("click", () => sortNumbers("asc"));
      document.getElementById("desc-btn").addEventListener("click", () => sortNumbers("desc"));
    }
  }

  const colorBtn = document.createElement("button");
  colorBtn.textContent = "🎨 Change Background";
  colorBtn.className = "btn btn-outline-dark position-fixed bottom-0 end-0 m-3";
  document.body.appendChild(colorBtn);
  const colors = ["#FFF8E1", "#E8F5E9", "#E3F2FD", "#F3E5F5", "#FFEBEE", "#FFFDE7"];
  colorBtn.addEventListener("click", () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
  });

  function updateDateTime() {
    const now = new Date();
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = now.getFullYear();
    const dateEl = document.getElementById("today-date") || document.querySelector("time[data-today]");
    if (dateEl) {
      const formatted = now.toLocaleString(undefined, { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
      dateEl.textContent = formatted;
    }
  }
  updateDateTime();
  setInterval(updateDateTime, 60000);

  if (currentPage === "index.html") {
    const container = document.querySelector("main.container");
    const gameSection = document.createElement("section");
    gameSection.className = "card shadow-sm p-4 mt-4";
    gameSection.innerHTML = `
      <h3 class="text-center text-warning mb-3">🎯 Guess the Number (1–100)</h3>
      <input id="guess-input" type="number" min="1" max="100" class="form-control mb-2" placeholder="Enter your guess">
      <button id="guess-btn" class="btn btn-warning text-dark w-100 mb-2">Check</button>
      <p id="guess-feedback" class="text-center fw-semibold"></p>
    `;
    container.appendChild(gameSection);
    const randomNum = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    document.getElementById("guess-btn").addEventListener("click", () => {
      const val = parseInt(document.getElementById("guess-input").value);
      const feedback = document.getElementById("guess-feedback");
      if (isNaN(val) || val < 1 || val > 100) {
        feedback.textContent = "Enter a number between 1 and 100!";
        feedback.style.color = "red";
        return;
        }
      attempts++;
      if (val === randomNum) {
        feedback.textContent = `🎉 Correct! You guessed it in ${attempts} attempts.`;
        feedback.style.color = "green";
      } else if (val < randomNum) {
        feedback.textContent = "Too low! Try again.";
        feedback.style.color = "orange";
      } else {
        feedback.textContent = "Too high! Try again.";
        feedback.style.color = "orange";
      }
    });
  }
});


// A6 enhancements
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = location.pathname.split("/").pop() || "index.html";

  // Ensure footer shows team info (non-personal) to satisfy assignment requirement
  const footer = document.querySelector("footer");
  if (footer && !document.getElementById("a6-team")) {
    const p = document.createElement("p");
    p.id = "a6-team";
    p.className = "mb-0 small text-muted";
    p.textContent = "Team: Healthy Life";
    footer.appendChild(p);
  }


  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){} }
  function load(key, fallback=null) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch(e){ return fallback; } }

  // Theme toggle injected neatly in navbar
  const nav = document.querySelector(".navbar .container, .navbar .container-fluid, .navbar");
  if (nav && !document.getElementById("a6-theme-toggle")) {
    const btn = document.createElement("button");
    btn.id = "a6-theme-toggle";
    btn.className = "btn btn-sm btn-outline-dark ms-auto a6-toggle";
    btn.textContent = "Theme";
    const navLinks = nav.querySelector(".navbar-nav");
    if (navLinks) navLinks.after(btn); else nav.appendChild(btn);
    const saved = load("a6_theme","light");
    if (saved === "dark") document.body.classList.add("a6-dark");
    btn.addEventListener("click", () => {
      document.body.classList.toggle("a6-dark");
      save("a6_theme", document.body.classList.contains("a6-dark") ? "dark" : "light");
    });
  }
});
    


// === A6 Enhancements (re-added) ===
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = location.pathname.split("/").pop() || "index.html";
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){} }
  function load(key, fallback=null) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch(e){ return fallback; } }

  // Theme toggle
  if (!document.getElementById("a6-theme-toggle")) {
    const nav = document.querySelector(".navbar .container, .navbar .container-fluid, .navbar");
    if (nav) {
      const btn = document.createElement("button");
      btn.id = "a6-theme-toggle";
      btn.className = "btn btn-sm btn-outline-dark ms-auto a6-toggle";
      btn.textContent = "Theme";
      const navLinks = nav.querySelector(".navbar-nav");
      if (navLinks) navLinks.after(btn); else nav.appendChild(btn);
      const saved = load("a6_theme","light");
      if (saved === "dark") document.body.classList.add("a6-dark");
      btn.addEventListener("click", () => {
        document.body.classList.toggle("a6-dark");
        save("a6_theme", document.body.classList.contains("a6-dark") ? "dark" : "light");
      });
    }
  }

  // Quote of the Day (API)
  if (currentPage === "index.html" && !document.getElementById("a6-quote")) {
    const main = document.querySelector("main, .container, .content") || document.body;
    const wrap = document.createElement("section");
    wrap.id = "a6-quote";
    wrap.className = "a6-card a6-fade mt-3";
    wrap.innerHTML = '<div class="d-flex justify-content-between align-items-center"><span class="a6-badge">Quote of the Day</span><button class="btn btn-sm btn-outline-secondary" id="a6-new-quote">Refresh</button></div><blockquote class="mt-2 mb-0" id="a6-quote-text">Loading...</blockquote>';
    main.prepend(wrap);
    setTimeout(()=>wrap.classList.add("a6-show"),10);
    async function getQuote(){
      try{
        const r = await fetch("https://api.quotable.io/random");
        const data = await r.json();
        document.getElementById("a6-quote-text").textContent = '“'+data.content+'” — '+data.author;
      } catch(e){
        document.getElementById("a6-quote-text").textContent = "Could not load quote. Please try again.";
      }
    }
    document.getElementById("a6-new-quote").addEventListener("click", getQuote);
    getQuote();
  }

  // Eating: dynamic recipes
  if (currentPage === "eating.html" && !document.getElementById("a6-recipes")) {
    const host = document.querySelector("main, .container") || document.body;
    const recipes = [
      { id:1, title:"Greek Yogurt Parfait", kcal:280, tags:["protein","breakfast"] },
      { id:2, title:"Quinoa Veggie Bowl", kcal:420, tags:["vegan","lunch"] },
      { id:3, title:"Grilled Salmon & Greens", kcal:510, tags:["omega3","dinner"] },
      { id:4, title:"Chicken Avocado Wrap", kcal:460, tags:["lunch","protein"] },
      { id:5, title:"Berry Oat Smoothie", kcal:330, tags:["drink","breakfast"] }
    ];
    const fav = new Set(load("a6_fav_recipes", []));

    const sec = document.createElement("section");
    sec.id = "a6-recipes";
    sec.className = "mt-3";
    sec.innerHTML = '<div class="d-flex gap-2 align-items-center mb-2"><input id="a6-search" class="form-control a6-input" placeholder="Search recipes..."><select id="a6-filter" class="form-select w-auto"><option value="">All</option><option>breakfast</option><option>lunch</option><option>dinner</option><option>vegan</option><option>protein</option><option>omega3</option><option>drink</option></select></div><div id="a6-recipes-grid" class="a6-grid"></div>';
    host.appendChild(sec);

    function card(r){
      const isFav = fav.has(r.id);
      return '<div class="a6-card"><div class="d-flex justify-content-between"><h5 class="mb-1">'+r.title+'</h5><button data-id="'+r.id+'" class="btn btn-sm '+(isFav?'btn-warning':'btn-outline-warning')+' a6-fav">'+(isFav?'★':'☆')+'</button></div><div class="text-muted">~ '+r.kcal+' kcal</div><div class="mt-2">'+r.tags.map(t=>'<span class="a6-badge me-1">'+t+'</span>').join('')+'</div></div>';
    }
    function render(list){ document.getElementById("a6-recipes-grid").innerHTML = list.map(card).join(""); }
    function applyFilters(){
      const q = document.getElementById("a6-search").value.toLowerCase();
      const tag = document.getElementById("a6-filter").value;
      let res = recipes.filter(r => r.title.toLowerCase().includes(q) || r.tags.some(t=>t.includes(q)));
      if (tag) res = res.filter(r => r.tags.includes(tag));
      render(res);
    }
    sec.addEventListener("click", (e)=>{
      const btn = e.target.closest(".a6-fav");
      if (!btn) return;
      const id = Number(btn.getAttribute("data-id"));
      if (fav.has(id)) fav.delete(id); else fav.add(id);
      try { localStorage.setItem("a6_fav_recipes", JSON.stringify(Array.from(fav))); } catch(e){}
      applyFilters();
    });
    document.getElementById("a6-search").addEventListener("keyup", applyFilters);
    document.getElementById("a6-filter").addEventListener("change", applyFilters);
    render(recipes);
  }

  // Fitness: plan generator with switch
  if (currentPage === "fitness.html" && !document.getElementById("a6-fitness")) {
    const host = document.querySelector("main, .container") || document.body;
    const sec = document.createElement("section");
    sec.id = "a6-fitness";
    sec.className = "mt-3 a6-card";
    sec.innerHTML = '<div class="d-flex flex-wrap gap-2 align-items-center"><select id="a6-goal" class="form-select w-auto"><option value="strength">Strength</option><option value="cardio">Cardio</option><option value="mobility">Mobility</option></select><input id="a6-mins" type="number" class="form-control w-auto" placeholder="Minutes" min="10" max="120"><button id="a6-plan" class="btn btn-warning text-dark fw-semibold">Generate Plan</button></div><div id="a6-plan-out" class="mt-3"></div>';
    host.appendChild(sec);
    function plan(goal, mins){
      let block;
      switch(goal){
        case "strength": block = ["Squats","Push-ups","Rows","Plank"]; break;
        case "cardio": block = ["Jog","Jump Rope","Burpees","Mountain Climbers"]; break;
        default: block = ["Hip Opener","Hamstring Stretch","T-Spine Twist","Ankle Mobility"];
      }
      const per = Math.max(5, Math.floor((mins||20) / block.length));
      return block.map(x => x+" — "+per+" min");
    }
    document.getElementById("a6-plan").addEventListener("click", ()=>{
      const goal = document.getElementById("a6-goal").value;
      const mins = Number(document.getElementById("a6-mins").value || 20);
      const lines = plan(goal, mins);
      document.getElementById("a6-plan-out").innerHTML = '<ul class="mb-0">'+lines.map(l=>'<li>'+l+'</li>').join('')+'</ul>';
    });
  }
});
