/* Botslab Routines Card — create/edit the vacuum's cleaning routines.
 * Reads sensor.<device>_schedules (schedules + rooms) and calls
 * botslab_vacuum.set_schedule / delete_schedule / run_schedule services.
 * Bilingual: English and Turkish with automatic language detection.
 * Encapsulated with Shadow DOM, semantic buttons, and native HA visual editor.
 */

const SUCTIONS = ["quiet", "standard", "powerful", "max", "auto"];

const I18N = {
  tr: {
    header: "Temizlik Rutinleri",
    addBtn: "＋ Yeni Rutin",
    empty: "Kayıtlı rutin yok. '＋ Yeni Rutin' ile ekleyin.",
    noEntity: "Lütfen kart yapılandırmasından bir süpürge (vacuum) varlığı seçin.",
    wholeHouse: "Tüm Ev",
    passes1: "1 geçiş",
    passes2: "2 geçiş",
    dayLabels: ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
    time: "Başlangıç Saati",
    days: "Günler",
    roomsLabel: "Odalar (temizleme sırasına göre tıklayın; boş = tüm ev)",
    mapNotLoaded: "Harita henüz yüklenmedi",
    suction: "Emiş Gücü",
    suctions: { quiet: "Sessiz", standard: "Standart", powerful: "Güçlü", max: "Maksimum", auto: "Otomatik" },
    passes: "Geçiş Sayısı",
    active: "Aktif",
    cancel: "İptal",
    save: "Kaydet",
    create: "Oluştur",
    pickOneDay: "Lütfen en az bir gün seçin.",
    runNowTitle: "Şimdi Çalıştır",
    editTitle: "Düzenle",
    deleteTitle: "Sil",
    deleteConfirm: "Silmek için tekrar tıklayın",
    routineStarted: "Rutin başlatılıyor...",
    routineSaved: "Rutin başarıyla kaydedildi.",
    routineDeleted: "Rutin silindi.",
    errorSaving: "Rutin kaydedilirken hata oluştu: ",
  },
  en: {
    header: "Cleaning Routines",
    addBtn: "＋ New Routine",
    empty: "No routines saved. Create one with '＋ New Routine'.",
    noEntity: "Please select a vacuum entity in the card configuration.",
    wholeHouse: "Whole House",
    passes1: "1 pass",
    passes2: "2 passes",
    dayLabels: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    time: "Start Time",
    days: "Days",
    roomsLabel: "Rooms (tap in order to clean; empty = whole house)",
    mapNotLoaded: "Map not loaded yet",
    suction: "Suction Power",
    suctions: { quiet: "Quiet", standard: "Standard", powerful: "Strong", max: "Max", auto: "Auto" },
    passes: "Passes",
    active: "Active",
    cancel: "Cancel",
    save: "Save",
    create: "Create",
    pickOneDay: "Select at least one day.",
    runNowTitle: "Run now",
    editTitle: "Edit",
    deleteTitle: "Delete",
    deleteConfirm: "Click again to confirm delete",
    routineStarted: "Starting routine...",
    routineSaved: "Routine saved successfully.",
    routineDeleted: "Routine deleted.",
    errorSaving: "Error saving routine: ",
  },
};

const CARD_TEMPLATE = document.createElement("template");
CARD_TEMPLATE.innerHTML = `
  <style>
    :host {
      display: block;
    }
    .wrap {
      padding: 8px 16px 16px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 0;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .row:first-child {
      border-top: none;
    }
    .time {
      font-size: 18px;
      font-weight: 600;
      min-width: 60px;
    }
    .mid {
      flex: 1;
      min-width: 0;
    }
    .days {
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    .sub {
      font-size: 12px;
      color: var(--secondary-text-color, #666);
      margin-top: 2px;
    }
    .btns {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    ha-icon-button {
      --mdc-icon-button-size: 36px;
    }
    .btn {
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.2;
      padding: 8px 16px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.18));
      background: transparent;
      color: var(--primary-text-color, inherit);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background-color 120ms ease, border-color 120ms ease, opacity 120ms ease;
    }
    .btn:hover:not(:disabled) {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
    }
    .btn:focus-visible,
    .chip:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .btn-outlined {
      color: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
    }
    .btn-primary {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color, #03a9f4);
    }
    .btn-primary:hover:not(:disabled) {
      background: var(--primary-color, #03a9f4);
      opacity: 0.9;
    }
    .addbtn {
      margin-top: 12px;
    }
    .editor {
      padding: 12px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      border-radius: 8px;
      margin-top: 12px;
    }
    .field {
      margin-bottom: 12px;
    }
    .field label,
    .field-label {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
      margin-bottom: 4px;
    }
    .field-inline {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .field-inline label {
      margin: 0;
    }
    .daygrid {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;
    }
    .roomgrid {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .chip {
      font: inherit;
      font-size: 12px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.18));
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color, inherit);
      cursor: pointer;
      user-select: none;
    }
    .daychip {
      border-radius: 16px;
    }
    .roomchip {
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .chip.on {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color, #03a9f4);
    }
    .ord {
      display: inline-block;
      width: 16px;
      height: 16px;
      line-height: 16px;
      text-align: center;
      border-radius: 50%;
      background: #fff;
      color: var(--primary-color, #03a9f4);
      font-size: 10px;
      font-weight: 700;
    }
    select,
    input[type="time"] {
      font: inherit;
      font-size: 14px;
      padding: 6px 8px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.18));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, inherit);
    }
    .actrow {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      margin-top: 12px;
    }
    .muted {
      color: var(--secondary-text-color, #666);
      font-style: italic;
    }
    .muted-center {
      padding: 16px 0;
      text-align: center;
    }
    .muted-list {
      padding: 8px 0;
    }
    .del-armed {
      color: var(--error-color, #db4437);
    }
    .ed-error {
      color: var(--error-color, #db4437);
      font-size: 13px;
      margin-top: 8px;
      display: none;
    }
  </style>
  <ha-card>
    <div class="wrap">
      <div id="list"></div>
      <div id="editor"></div>
      <button type="button" id="addbtn" class="btn btn-outlined addbtn"></button>
    </div>
  </ha-card>
`;

function matchSchedulesSensorForVacuum(states, vacuumEntityId) {
  if (!states) return null;
  const schedSensors = Object.keys(states).filter(
    (id) => id.startsWith("sensor.") && states[id]?.attributes?.schedules !== undefined
  );
  if (vacuumEntityId) {
    const parts = String(vacuumEntityId).split(".");
    const objectId = parts.length > 1 ? parts[1] : "";
    if (objectId) {
      const exact = `sensor.${objectId}_schedules`;
      if (states[exact]) return exact;
      const prefixed = schedSensors.find((id) => id.startsWith(`sensor.${objectId}_`));
      if (prefixed) return prefixed;
      if (schedSensors.length === 1) return schedSensors[0];
      return exact;
    }
  }
  return schedSensors.length === 1 ? schedSensors[0] : null;
}

class BotslabRoutinesCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  setConfig(config) {
    this._config = Object.assign({}, config);
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) {
      this._form.hass = hass;
    }
  }

  _render() {
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.schema = [
        { name: "entity", required: true, selector: { entity: { domain: "vacuum" } } },
        { name: "title", selector: { text: {} } },
        { name: "schedules_entity", selector: { entity: { domain: "sensor" } } },
      ];
      this._form.computeLabel = (s) => {
        if (s.name === "entity") return "Vacuum Entity";
        if (s.name === "title") return "Card Title (optional)";
        if (s.name === "schedules_entity") return "Schedules Sensor (optional)";
        return s.name;
      };
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        this._config = Object.assign({}, this._config, ev.detail.value);
        this.dispatchEvent(
          new CustomEvent("config-changed", {
            detail: { config: this._config },
            bubbles: true,
            composed: true,
          })
        );
      });
      this.shadowRoot.appendChild(this._form);
    }
    this._form.data = this._config;
    if (this._hass) {
      this._form.hass = this._hass;
    }
  }
}

if (!customElements.get("botslab-routines-card-editor")) {
  customElements.define("botslab-routines-card-editor", BotslabRoutinesCardEditor);
}

class BotslabRoutinesCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._editing = null;
    this._built = false;
    this._lastKey = null;
    this._armDeleteSlot = null;
    this._armDeleteTimer = null;
  }

  static async getConfigElement() {
    return document.createElement("botslab-routines-card-editor");
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { domain: "vacuum" } } },
        { name: "title", selector: { text: {} } },
        { name: "schedules_entity", selector: { entity: { domain: "sensor" } } },
      ],
      computeLabel: (s) => {
        if (s.name === "entity") return "Vacuum Entity";
        if (s.name === "title") return "Card Title (optional)";
        if (s.name === "schedules_entity") return "Schedules Sensor (optional)";
        return s.name;
      },
    };
  }

  static getStubConfig(hass, entities) {
    const list = entities || [];
    const vac =
      list.find((e) => e.startsWith("vacuum.")) ||
      Object.keys(hass?.states || {}).find((s) => s.startsWith("vacuum.")) ||
      "";
    const sched = matchSchedulesSensorForVacuum(hass?.states, vac);
    return {
      type: "custom:botslab-routines-card",
      ...(vac ? { entity: vac } : {}),
      ...(sched ? { schedules_entity: sched } : {}),
    };
  }

  disconnectedCallback() {
    if (this._armDeleteTimer) {
      clearTimeout(this._armDeleteTimer);
      this._armDeleteTimer = null;
    }
  }

  setConfig(config) {
    this._config = Object.assign({}, config);
    this._editing = null;
    this._built = false;
    this._lastKey = null;
    this._armDeleteSlot = null;
    if (this._hass) {
      this._build();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    if (!this._editing) {
      const key = JSON.stringify({
        entity: this._vacuumEntity(),
        sched: this._schedEntity(),
        data: this._data(),
        lang: this._hass?.language || this._hass?.locale?.language || "en",
      });
      if (key !== this._lastKey) {
        this._lastKey = key;
        this._updateHeaderAndLabels();
        this._renderList();
      }
    }
  }

  getCardSize() {
    return 8;
  }

  _notify(message) {
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message },
        bubbles: true,
        composed: true,
      })
    );
  }

  _vacuumEntity() {
    if (this._config.entity) return this._config.entity;
    const states = this._hass?.states;
    if (!states) return null;
    const vacuums = Object.keys(states).filter((id) => id.startsWith("vacuum."));
    return vacuums.length === 1 ? vacuums[0] : null;
  }

  _t() {
    const lang = (this._hass && (this._hass.language || this._hass.locale?.language || "")) || "en";
    return lang.startsWith("tr") ? I18N.tr : I18N.en;
  }

  _schedEntity() {
    if (this._config.schedules_entity) return this._config.schedules_entity;
    const vac = this._vacuumEntity();
    return matchSchedulesSensorForVacuum(this._hass?.states, vac);
  }

  _data() {
    const ent = this._schedEntity();
    const st = ent && this._hass && this._hass.states[ent];
    const a = st ? st.attributes : {};
    return { schedules: a.schedules || [], rooms: a.rooms || {} };
  }

  _call(service, data) {
    const vac = this._vacuumEntity();
    if (!vac) return Promise.reject(new Error("No vacuum entity configured"));
    return this._hass.callService("botslab_vacuum", service, data, {
      entity_id: vac,
    });
  }

  _updateHeaderAndLabels() {
    const t = this._t();
    const card = this.shadowRoot.querySelector("ha-card");
    if (card) card.setAttribute("header", this._config.title || t.header);
    const addBtn = this.shadowRoot.querySelector("#addbtn");
    if (addBtn) addBtn.textContent = t.addBtn;
  }

  _build() {
    this.shadowRoot.replaceChildren(CARD_TEMPLATE.content.cloneNode(true));
    this._built = true;
    this._updateHeaderAndLabels();
    const addBtn = this.shadowRoot.querySelector("#addbtn");
    if (addBtn) {
      addBtn.addEventListener("click", () => this._openEditor(-1));
    }
    this._renderList();
  }

  _renderList() {
    const t = this._t();
    const list = this.shadowRoot.querySelector("#list");
    const addBtn = this.shadowRoot.querySelector("#addbtn");
    const vac = this._vacuumEntity();

    if (!vac) {
      if (list) {
        const muted = document.createElement("div");
        muted.className = "muted muted-center";
        muted.textContent = t.noEntity;
        list.replaceChildren(muted);
      }
      if (addBtn) addBtn.style.display = "none";
      return;
    }
    if (addBtn && !this._editing) addBtn.style.display = "";

    const { schedules, rooms } = this._data();
    if (!list) return;
    list.replaceChildren();

    if (!schedules.length) {
      const muted = document.createElement("div");
      muted.className = "muted muted-list";
      muted.textContent = t.empty;
      list.appendChild(muted);
      return;
    }

    schedules.forEach((s) => {
      const slot = s.slot;
      const dayNames = (s.days || []).map((d) => t.dayLabels[d]).join(" ");
      const rList = s.room_ids || [];
      let target;
      if (rList && rList.length) {
        target = rList.map((r) => rooms[r] || `#${r}`).join(" → ");
      } else {
        target = t.wholeHouse;
      }
      const suc = t.suctions[s.suction] || s.suction;
      const passText = s.passes === 2 ? t.passes2 : t.passes1;
      const isDelArmed = this._armDeleteSlot === slot;

      const row = document.createElement("div");
      row.className = "row";
      row.dataset.slot = String(slot);

      const timeEl = document.createElement("div");
      timeEl.className = "time";
      timeEl.textContent = s.time || "";
      row.appendChild(timeEl);

      const midEl = document.createElement("div");
      midEl.className = "mid";

      const daysEl = document.createElement("div");
      daysEl.className = "days";
      daysEl.textContent = dayNames || "—";
      midEl.appendChild(daysEl);

      const subEl = document.createElement("div");
      subEl.className = "sub";
      subEl.textContent = `${target} • ${suc} • ${passText}`;
      midEl.appendChild(subEl);
      row.appendChild(midEl);

      const btns = document.createElement("div");
      btns.className = "btns";

      const sw = document.createElement("ha-switch");
      sw.setAttribute("aria-label", `${t.active} ${s.time || ""}`.trim());
      if (s.active) sw.setAttribute("checked", "");
      sw.addEventListener("change", (ev) => {
        const checked = ev.target.checked;
        const cur = schedules.find((item) => item.slot === slot);
        if (!cur) return;
        const curRooms = (cur.room_ids || []).map(String);
        this._call("set_schedule", {
          slot: slot,
          time: cur.time,
          days: cur.days,
          room_ids: curRooms,
          suction: cur.suction,
          passes: cur.passes,
          active: checked,
        }).catch((err) => {
          console.error(err);
          ev.target.checked = !checked;
          this._notify("Error: " + (err.message || err));
        });
      });
      btns.appendChild(sw);

      const runBtn = document.createElement("ha-icon-button");
      runBtn.className = "run-btn";
      runBtn.setAttribute("title", t.runNowTitle);
      runBtn.setAttribute("aria-label", t.runNowTitle);
      const runIcon = document.createElement("ha-icon");
      runIcon.setAttribute("icon", "mdi:play");
      runBtn.appendChild(runIcon);
      runBtn.addEventListener("click", () => {
        this._notify(t.routineStarted);
        this._call("run_schedule", { slot: slot }).catch((err) => {
          console.error(err);
          this._notify("Error: " + (err.message || err));
        });
      });
      btns.appendChild(runBtn);

      const editBtn = document.createElement("ha-icon-button");
      editBtn.className = "edit-btn";
      editBtn.setAttribute("title", t.editTitle);
      editBtn.setAttribute("aria-label", t.editTitle);
      const editIcon = document.createElement("ha-icon");
      editIcon.setAttribute("icon", "mdi:pencil");
      editBtn.appendChild(editIcon);
      editBtn.addEventListener("click", () => this._openEditor(slot));
      btns.appendChild(editBtn);

      const delBtn = document.createElement("ha-icon-button");
      delBtn.className = `del-btn ${isDelArmed ? "del-armed" : ""}`;
      const delTitle = isDelArmed ? t.deleteConfirm : t.deleteTitle;
      delBtn.setAttribute("title", delTitle);
      delBtn.setAttribute("aria-label", delTitle);
      const delIcon = document.createElement("ha-icon");
      delIcon.setAttribute("icon", isDelArmed ? "mdi:alert" : "mdi:delete");
      delBtn.appendChild(delIcon);
      delBtn.addEventListener("click", () => {
        if (this._armDeleteSlot === slot) {
          clearTimeout(this._armDeleteTimer);
          this._armDeleteTimer = null;
          this._armDeleteSlot = null;
          this._call("delete_schedule", { slot: slot })
            .then(() => {
              this._lastKey = null;
              this._renderList();
              this._notify(t.routineDeleted);
            })
            .catch((err) => {
              console.error(err);
              this._notify("Error: " + (err.message || err));
            });
        } else {
          this._armDeleteSlot = slot;
          this._renderList();
          this._notify(t.deleteConfirm);
          clearTimeout(this._armDeleteTimer);
          this._armDeleteTimer = setTimeout(() => {
            this._armDeleteTimer = null;
            this._armDeleteSlot = null;
            this._renderList();
          }, 4000);
        }
      });
      btns.appendChild(delBtn);

      row.appendChild(btns);
      list.appendChild(row);
    });
  }

  _openEditor(slot) {
    const { schedules } = this._data();
    if (slot >= 0) {
      const cur = schedules.find((s) => s.slot === slot);
      if (!cur) return;
      this._editing = {
        slot: cur.slot,
        time: cur.time,
        days: new Set(cur.days || []),
        rooms: [...(cur.room_ids || [])],
        suction: cur.suction || "auto",
        passes: cur.passes || 1,
        active: cur.active !== false,
      };
    } else {
      this._editing = {
        slot: -1,
        time: "09:00",
        days: new Set(),
        rooms: [],
        suction: "auto",
        passes: 1,
        active: true,
      };
    }
    const addBtn = this.shadowRoot.querySelector("#addbtn");
    if (addBtn) addBtn.style.display = "none";
    this._renderEditor();
  }

  _closeEditor() {
    this._editing = null;
    const ed = this.shadowRoot.querySelector("#editor");
    if (ed) ed.replaceChildren();
    const addBtn = this.shadowRoot.querySelector("#addbtn");
    if (addBtn && this._vacuumEntity()) addBtn.style.display = "";
    this._lastKey = null;
    this._renderList();
  }

  _renderEditor() {
    const t = this._t();
    const e = this._editing;
    const { rooms } = this._data();
    const ed = this.shadowRoot.querySelector("#editor");
    if (!ed) return;

    const editorDiv = document.createElement("div");
    editorDiv.className = "editor";

    // 1. Time field
    const timeField = document.createElement("div");
    timeField.className = "field";
    const timeLabel = document.createElement("label");
    timeLabel.htmlFor = "ed-time";
    timeLabel.textContent = t.time;
    timeField.appendChild(timeLabel);
    const timeInput = document.createElement("input");
    timeInput.type = "time";
    timeInput.id = "ed-time";
    timeInput.value = e.time || "";
    timeInput.addEventListener("change", (ev) => {
      e.time = ev.target.value;
    });
    timeField.appendChild(timeInput);
    editorDiv.appendChild(timeField);

    // 2. Days field
    const daysField = document.createElement("div");
    daysField.className = "field";
    const daysLabel = document.createElement("span");
    daysLabel.className = "field-label";
    daysLabel.textContent = t.days;
    daysField.appendChild(daysLabel);
    const dayGrid = document.createElement("div");
    dayGrid.className = "daygrid";
    dayGrid.id = "ed-days";
    t.dayLabels.forEach((lbl, idx) => {
      const selected = e.days.has(idx);
      const dayChip = document.createElement("button");
      dayChip.type = "button";
      dayChip.className = `chip daychip ${selected ? "on" : ""}`;
      dayChip.dataset.day = String(idx);
      dayChip.setAttribute("aria-pressed", String(selected));
      dayChip.textContent = lbl;
      dayChip.addEventListener("click", () => {
        if (e.days.has(idx)) e.days.delete(idx);
        else e.days.add(idx);
        this._renderEditor();
      });
      dayGrid.appendChild(dayChip);
    });
    daysField.appendChild(dayGrid);
    editorDiv.appendChild(daysField);

    // 3. Rooms field
    const roomsField = document.createElement("div");
    roomsField.className = "field";
    const roomsLabel = document.createElement("span");
    roomsLabel.className = "field-label";
    roomsLabel.textContent = t.roomsLabel;
    roomsField.appendChild(roomsLabel);
    const roomGrid = document.createElement("div");
    roomGrid.className = "roomgrid";
    roomGrid.id = "ed-rooms";
    const roomEntries = Object.entries(rooms);
    if (roomEntries.length) {
      roomEntries.forEach(([id, name]) => {
        const ordIdx = e.rooms.findIndex((r) => String(r) === String(id));
        const on = ordIdx >= 0;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `chip roomchip ${on ? "on" : ""}`;
        chip.dataset.rid = String(id);
        chip.setAttribute("aria-pressed", String(on));
        if (on) {
          const ordSpan = document.createElement("span");
          ordSpan.className = "ord";
          ordSpan.textContent = String(ordIdx + 1);
          chip.appendChild(ordSpan);
        }
        const nameSpan = document.createElement("span");
        nameSpan.textContent = String(name);
        chip.appendChild(nameSpan);

        chip.addEventListener("click", () => {
          const rid = String(id);
          const idx = e.rooms.findIndex((r) => String(r) === rid);
          if (idx >= 0) e.rooms.splice(idx, 1);
          else e.rooms.push(rid);
          this._renderEditor();
        });
        roomGrid.appendChild(chip);
      });
    } else {
      const muted = document.createElement("div");
      muted.className = "muted";
      muted.textContent = t.mapNotLoaded;
      roomGrid.appendChild(muted);
    }
    roomsField.appendChild(roomGrid);
    editorDiv.appendChild(roomsField);

    // 4. Suction field
    const sucField = document.createElement("div");
    sucField.className = "field";
    const sucLabel = document.createElement("label");
    sucLabel.htmlFor = "ed-suction";
    sucLabel.textContent = t.suction;
    sucField.appendChild(sucLabel);
    const sucSelect = document.createElement("select");
    sucSelect.id = "ed-suction";
    SUCTIONS.forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = t.suctions[k] || k;
      if (e.suction === k) opt.selected = true;
      sucSelect.appendChild(opt);
    });
    sucSelect.addEventListener("change", (ev) => {
      e.suction = ev.target.value;
    });
    sucField.appendChild(sucSelect);
    editorDiv.appendChild(sucField);

    // 5. Passes field
    const passField = document.createElement("div");
    passField.className = "field";
    const passLabel = document.createElement("label");
    passLabel.htmlFor = "ed-passes";
    passLabel.textContent = t.passes;
    passField.appendChild(passLabel);
    const passSelect = document.createElement("select");
    passSelect.id = "ed-passes";
    [1, 2].forEach((val) => {
      const opt = document.createElement("option");
      opt.value = String(val);
      opt.textContent = String(val);
      if (e.passes === val) opt.selected = true;
      passSelect.appendChild(opt);
    });
    passSelect.addEventListener("change", (ev) => {
      e.passes = Number(ev.target.value);
    });
    passField.appendChild(passSelect);
    editorDiv.appendChild(passField);

    // 6. Active switch
    const activeField = document.createElement("div");
    activeField.className = "field field-inline";
    const activeLabel = document.createElement("label");
    activeLabel.htmlFor = "ed-active";
    activeLabel.textContent = t.active;
    activeField.appendChild(activeLabel);
    const activeSwitch = document.createElement("ha-switch");
    activeSwitch.id = "ed-active";
    activeSwitch.setAttribute("aria-label", t.active);
    if (e.active) activeSwitch.setAttribute("checked", "");
    activeSwitch.addEventListener("change", (ev) => {
      e.active = ev.target.checked;
    });
    activeField.appendChild(activeSwitch);
    editorDiv.appendChild(activeField);

    // Error div
    const errDiv = document.createElement("div");
    errDiv.id = "ed-error";
    errDiv.className = "ed-error";
    errDiv.setAttribute("role", "alert");
    editorDiv.appendChild(errDiv);

    // Action row (Cancel & Save)
    const actRow = document.createElement("div");
    actRow.className = "actrow";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.id = "ed-cancel";
    cancelBtn.className = "btn";
    cancelBtn.textContent = t.cancel;
    cancelBtn.addEventListener("click", () => this._closeEditor());
    actRow.appendChild(cancelBtn);

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.id = "ed-save";
    saveBtn.className = "btn btn-primary";
    saveBtn.textContent = e.slot >= 0 ? t.save : t.create;
    saveBtn.addEventListener("click", () => {
      const errEl = editorDiv.querySelector("#ed-error");
      if (!e.days.size) {
        if (errEl) {
          errEl.textContent = t.pickOneDay;
          errEl.style.display = "block";
        }
        this._notify(t.pickOneDay);
        return;
      }
      const roomList = (e.rooms || []).map(String);
      saveBtn.disabled = true;
      this._call("set_schedule", {
        slot: e.slot,
        time: e.time,
        days: Array.from(e.days).sort(),
        room_ids: roomList,
        suction: e.suction,
        passes: e.passes,
        active: e.active,
      })
        .then(() => {
          this._closeEditor();
          this._notify(t.routineSaved);
        })
        .catch((err) => {
          console.error(err);
          saveBtn.disabled = false;
          const msg = (err && (err.message || err.error || err)) || String(err);
          if (errEl) {
            errEl.textContent = t.errorSaving + msg;
            errEl.style.display = "block";
          }
          this._notify(t.errorSaving + msg);
        });
    });
    actRow.appendChild(saveBtn);
    editorDiv.appendChild(actRow);

    ed.replaceChildren(editorDiv);
    this._lastKey = null;
  }
}

if (!customElements.get("botslab-routines-card")) {
  customElements.define("botslab-routines-card", BotslabRoutinesCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "botslab-routines-card")) {
  window.customCards.push({
    type: "botslab-routines-card",
    name: "Botslab Routines",
    description: "Create and edit scheduled cleaning routines for Botslab robots",
    preview: true,
  });
}
