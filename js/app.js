/* ============================================================
   StudyDeck — application logic
   Plain JavaScript + Alpine.js. No build step, no dependencies.
   ============================================================ */

const STORAGE_KEY = 'studydeck:v1';
const DATA_VERSION = 1;
const COLORS = ['violet', 'teal', 'amber', 'rose', 'blue', 'emerald'];

function makeId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowIso() {
  return new Date().toISOString();
}

function nonNegativeInt(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
}

function normalizeCard(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const front = String(raw.front ?? '').trim().slice(0, 300);
  const back = String(raw.back ?? '').trim().slice(0, 500);
  if (!front || !back) return null;

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : makeId('card'),
    front,
    back,
    seen: nonNegativeInt(raw.seen),
    correct: nonNegativeInt(raw.correct),
    lastReviewedAt: typeof raw.lastReviewedAt === 'string' ? raw.lastReviewedAt : null,
  };
}

function normalizeDeck(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const title = String(raw.title ?? '').trim().slice(0, 60);
  if (!title) return null;

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : makeId('deck'),
    title,
    subject: String(raw.subject ?? '').trim().slice(0, 40),
    color: COLORS.includes(raw.color) ? raw.color : 'violet',
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : nowIso(),
    cards: Array.isArray(raw.cards) ? raw.cards.map(normalizeCard).filter(Boolean) : [],
  };
}

function sampleDecks() {
  const day = 86_400_000;
  const ago = (days) => new Date(Date.now() - days * day).toISOString();

  return [
    {
      id: makeId('deck'),
      title: 'Operating Systems',
      subject: 'CSE · Semester 3',
      color: 'violet',
      createdAt: ago(21),
      cards: [
        {
          id: makeId('card'),
          front: 'What is the difference between a process and a thread?',
          back: 'A process has its own memory space. Threads share the memory of their process, so switching between them is cheaper.',
          seen: 4,
          correct: 3,
          lastReviewedAt: ago(2),
        },
        {
          id: makeId('card'),
          front: 'What is a deadlock?',
          back: 'A state where two or more processes wait forever for resources held by each other.',
          seen: 3,
          correct: 2,
          lastReviewedAt: ago(3),
        },
        {
          id: makeId('card'),
          front: 'Why does an operating system use virtual memory?',
          back: 'It gives every process the illusion of a large, private address space and lets unused pages live on disk.',
          seen: 2,
          correct: 2,
          lastReviewedAt: ago(5),
        },
        {
          id: makeId('card'),
          front: 'What happens during a context switch?',
          back: 'The CPU saves the current process state, then restores the saved state of the next process.',
          seen: 2,
          correct: 1,
          lastReviewedAt: ago(6),
        },
        {
          id: makeId('card'),
          front: 'What is a page fault?',
          back: 'The CPU asks for a page that is not currently in physical memory, so the OS must load it from disk.',
          seen: 1,
          correct: 0,
          lastReviewedAt: ago(7),
        },
        {
          id: makeId('card'),
          front: 'What is starvation in scheduling?',
          back: 'A process waits indefinitely because higher-priority work keeps arriving and taking the CPU.',
          seen: 0,
          correct: 0,
          lastReviewedAt: null,
        },
      ],
    },
    {
      id: makeId('deck'),
      title: 'JavaScript Basics',
      subject: 'Web development',
      color: 'amber',
      createdAt: ago(14),
      cards: [
        {
          id: makeId('card'),
          front: 'When should you use const instead of let?',
          back: 'Use const by default. Switch to let only when the variable must be reassigned later.',
          seen: 5,
          correct: 4,
          lastReviewedAt: ago(1),
        },
        {
          id: makeId('card'),
          front: 'What is the difference between == and ===?',
          back: '=== compares value and type without converting. == converts types first, which causes surprising results.',
          seen: 4,
          correct: 3,
          lastReviewedAt: ago(2),
        },
        {
          id: makeId('card'),
          front: 'What does Array.prototype.map() return?',
          back: 'A new array with the same length, where each item is the result of calling the callback on the original item.',
          seen: 2,
          correct: 1,
          lastReviewedAt: ago(4),
        },
        {
          id: makeId('card'),
          front: 'What is a closure?',
          back: 'A function bundled with the variables from the scope where it was created, even after that scope has finished.',
          seen: 1,
          correct: 0,
          lastReviewedAt: ago(5),
        },
        {
          id: makeId('card'),
          front: 'What does JSON.stringify() do?',
          back: 'Turns a JavaScript value into a JSON string so it can be saved or sent somewhere.',
          seen: 0,
          correct: 0,
          lastReviewedAt: null,
        },
      ],
    },
    {
      id: makeId('deck'),
      title: 'DBMS Quick Revision',
      subject: 'Placement prep',
      color: 'teal',
      createdAt: ago(5),
      cards: [
        {
          id: makeId('card'),
          front: 'What is a primary key?',
          back: 'A column (or set of columns) that uniquely identifies each row. It cannot be null.',
          seen: 1,
          correct: 1,
          lastReviewedAt: ago(2),
        },
        {
          id: makeId('card'),
          front: 'What does ACID stand for?',
          back: 'Atomicity, Consistency, Isolation, Durability — the four guarantees of a reliable transaction.',
          seen: 0,
          correct: 0,
          lastReviewedAt: null,
        },
        {
          id: makeId('card'),
          front: 'Why do databases use indexes?',
          back: 'An index is a shortcut structure that lets the database find rows without scanning the whole table.',
          seen: 0,
          correct: 0,
          lastReviewedAt: null,
        },
        {
          id: makeId('card'),
          front: 'What is normalization?',
          back: 'Organizing tables so each fact is stored once, which reduces duplication and update mistakes.',
          seen: 0,
          correct: 0,
          lastReviewedAt: null,
        },
      ],
    },
  ];
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

document.addEventListener('alpine:init', () => {
  Alpine.data('studyDeck', () => ({
    decks: [],
    view: 'decks',
    activeDeckId: null,
    query: '',
    cardQuery: '',
    deckMenuOpen: false,
    colors: COLORS,
    session: null,
    storageError: '',
    toast: { open: false, message: '' },

    deckModal: {
      open: false,
      mode: 'create',
      id: null,
      title: '',
      subject: '',
      color: 'violet',
      error: '',
    },

    cardModal: {
      open: false,
      mode: 'create',
      id: null,
      front: '',
      back: '',
      error: '',
    },

    dataModal: {
      open: false,
      importText: '',
      error: '',
      notice: '',
    },

    confirmModal: {
      open: false,
      title: '',
      message: '',
      confirmLabel: 'Delete',
      action: '',
      id: null,
    },

    /* ------------------------------ lifecycle ------------------------------ */

    init() {
      this.load();
      if (this.storageError) {
        this.notify(this.storageError);
      }
    },

    /* ------------------------------ getters ------------------------------ */

    get activeDeck() {
      return this.decks.find((deck) => deck.id === this.activeDeckId) ?? null;
    },

    get totalCards() {
      return this.decks.reduce((total, deck) => total + deck.cards.length, 0);
    },

    get totalKnown() {
      return this.decks.reduce(
        (total, deck) => total + deck.cards.filter((card) => card.correct > 0).length,
        0
      );
    },

    get overallMastery() {
      if (this.totalCards === 0) return 0;
      return Math.round((this.totalKnown / this.totalCards) * 100);
    },

    get totalReviews() {
      return this.decks.reduce(
        (total, deck) => total + deck.cards.reduce((sum, card) => sum + card.seen, 0),
        0
      );
    },

    get filteredDecks() {
      const needle = this.query.trim().toLowerCase();
      if (!needle) return this.decks;

      return this.decks.filter((deck) => {
        const cardText = deck.cards.map((card) => `${card.front} ${card.back}`).join(' ');
        return `${deck.title} ${deck.subject} ${cardText}`.toLowerCase().includes(needle);
      });
    },

    get filteredCards() {
      if (!this.activeDeck) return [];
      const needle = this.cardQuery.trim().toLowerCase();
      if (!needle) return this.activeDeck.cards;

      return this.activeDeck.cards.filter((card) =>
        `${card.front} ${card.back}`.toLowerCase().includes(needle)
      );
    },

    get sessionCard() {
      if (!this.session || !this.activeDeck) return null;
      const cardId = this.session.cards[this.session.index];
      return this.activeDeck.cards.find((card) => card.id === cardId) ?? null;
    },

    get sessionProgress() {
      if (!this.session) return 0;
      if (this.session.finished) return 100;
      return Math.round((this.session.index / this.session.cards.length) * 100);
    },

    get sessionScore() {
      if (!this.session || this.session.cards.length === 0) return 0;
      return Math.round((this.session.correct / this.session.cards.length) * 100);
    },

    get summaryMessage() {
      const score = this.sessionScore;
      if (score >= 90) return 'Excellent recall. The answers are starting to stick.';
      if (score >= 70) return 'Solid session. Review the misses and you are nearly there.';
      if (score >= 40) return 'Good start. The cards you missed are the ones worth another pass.';
      return 'That is what practice is for. Run the missed cards again while they are fresh.';
    },

    get anyModalOpen() {
      return (
        this.deckModal.open ||
        this.cardModal.open ||
        this.dataModal.open ||
        this.confirmModal.open
      );
    },

    /* ------------------------------ helpers ------------------------------ */

    deckMastery(deck) {
      if (!deck || deck.cards.length === 0) return 0;
      const known = deck.cards.filter((card) => card.correct > 0).length;
      return Math.round((known / deck.cards.length) * 100);
    },

    cardStatus(card) {
      if (card.seen === 0) return 'new';
      return card.correct > 0 ? 'known' : 'learning';
    },

    notify(message) {
      this.toast.message = message;
      this.toast.open = true;
      window.clearTimeout(this._toastTimer);
      this._toastTimer = window.setTimeout(() => {
        this.toast.open = false;
      }, 2600);
    },

    scrollTop() {
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    focusRef(refName) {
      window.setTimeout(() => {
        const element = this.$refs[refName];
        if (element && typeof element.focus === 'function') {
          element.focus();
        }
      }, 40);
    },

    /* ------------------------------ persistence ------------------------------ */

    load() {
      let raw = null;

      try {
        raw = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        this.storageError = 'This browser is blocking local storage, so changes will not be saved.';
        this.decks = sampleDecks();
        return;
      }

      if (!raw) {
        this.decks = sampleDecks();
        this.persist();
        return;
      }

      try {
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.decks)) {
          throw new Error('Unexpected data shape');
        }
        this.decks = parsed.decks.map(normalizeDeck).filter(Boolean);
      } catch {
        this.storageError = 'Saved data could not be read, so sample decks were restored.';
        this.decks = sampleDecks();
        this.persist();
      }
    },

    persist() {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            version: DATA_VERSION,
            savedAt: nowIso(),
            decks: this.decks,
          })
        );
      } catch {
        this.notify('Could not save. Your browser storage may be full or blocked.');
      }
    },

    /* ------------------------------ navigation ------------------------------ */

    goHome() {
      this.view = 'decks';
      this.activeDeckId = null;
      this.cardQuery = '';
      this.session = null;
      this.deckMenuOpen = false;
      this.scrollTop();
    },

    openDeck(deckId) {
      this.activeDeckId = deckId;
      this.view = 'deck';
      this.cardQuery = '';
      this.deckMenuOpen = false;
      this.scrollTop();
    },

    /* ------------------------------ deck actions ------------------------------ */

    openCreateDeck() {
      this.deckModal = {
        open: true,
        mode: 'create',
        id: null,
        title: '',
        subject: '',
        color: 'violet',
        error: '',
      };
      this.focusRef('deckTitle');
    },

    openEditDeck() {
      if (!this.activeDeck) return;
      this.deckModal = {
        open: true,
        mode: 'edit',
        id: this.activeDeck.id,
        title: this.activeDeck.title,
        subject: this.activeDeck.subject,
        color: this.activeDeck.color,
        error: '',
      };
      this.focusRef('deckTitle');
    },

    closeDeckModal() {
      this.deckModal.open = false;
    },

    saveDeck() {
      const title = this.deckModal.title.trim();
      const subject = this.deckModal.subject.trim();

      if (!title) {
        this.deckModal.error = 'Give your deck a name so you can find it later.';
        return;
      }

      if (this.deckModal.mode === 'edit') {
        const deck = this.decks.find((item) => item.id === this.deckModal.id);
        if (!deck) {
          this.deckModal.error = 'That deck no longer exists.';
          return;
        }
        deck.title = title;
        deck.subject = subject;
        deck.color = this.deckModal.color;
        this.persist();
        this.closeDeckModal();
        this.notify('Deck updated.');
        return;
      }

      const deck = {
        id: makeId('deck'),
        title,
        subject,
        color: this.deckModal.color,
        createdAt: nowIso(),
        cards: [],
      };

      this.decks.unshift(deck);
      this.persist();
      this.closeDeckModal();
      this.openDeck(deck.id);
      this.notify('Deck created. Add your first card.');
    },

    askDeleteDeck(deck) {
      if (!deck) return;
      this.confirmModal = {
        open: true,
        title: 'Delete this deck?',
        message: `“${deck.title}” and its ${deck.cards.length} card${deck.cards.length === 1 ? '' : 's'} will be removed. This cannot be undone.`,
        confirmLabel: 'Delete deck',
        action: 'deck',
        id: deck.id,
      };
      this.focusRef('confirmCancel');
    },

    confirmResetDeck() {
      if (!this.activeDeck) return;
      this.confirmModal = {
        open: true,
        title: 'Reset deck progress?',
        message: 'Every card in this deck will be marked as new. The questions and answers stay.',
        confirmLabel: 'Reset progress',
        action: 'resetDeck',
        id: this.activeDeck.id,
      };
      this.focusRef('confirmCancel');
    },

    /* ------------------------------ card actions ------------------------------ */

    openCreateCard() {
      if (!this.activeDeck) return;
      this.cardModal = {
        open: true,
        mode: 'create',
        id: null,
        front: '',
        back: '',
        error: '',
      };
      this.focusRef('cardFront');
    },

    openEditCard(card) {
      this.cardModal = {
        open: true,
        mode: 'edit',
        id: card.id,
        front: card.front,
        back: card.back,
        error: '',
      };
      this.focusRef('cardFront');
    },

    closeCardModal() {
      this.cardModal.open = false;
    },

    saveCard() {
      if (!this.activeDeck) return;

      const front = this.cardModal.front.trim();
      const back = this.cardModal.back.trim();

      if (!front || !back) {
        this.cardModal.error = 'Both sides need text. A question with no answer is hard to study.';
        return;
      }

      if (this.cardModal.mode === 'edit') {
        const card = this.activeDeck.cards.find((item) => item.id === this.cardModal.id);
        if (!card) {
          this.cardModal.error = 'That card no longer exists.';
          return;
        }
        card.front = front;
        card.back = back;
        this.persist();
        this.closeCardModal();
        this.notify('Card updated.');
        return;
      }

      this.activeDeck.cards.unshift({
        id: makeId('card'),
        front,
        back,
        seen: 0,
        correct: 0,
        lastReviewedAt: null,
      });
      this.persist();
      this.cardQuery = '';
      this.closeCardModal();
      this.notify('Card added.');
    },

    askDeleteCard(card) {
      const preview = card.front.length > 60 ? `${card.front.slice(0, 60)}…` : card.front;
      this.confirmModal = {
        open: true,
        title: 'Delete this card?',
        message: `“${preview}” will be removed from this deck. This cannot be undone.`,
        confirmLabel: 'Delete card',
        action: 'card',
        id: card.id,
      };
      this.focusRef('confirmCancel');
    },

    /* ------------------------------ confirmations ------------------------------ */

    closeConfirm() {
      this.confirmModal.open = false;
    },

    confirmResetAll() {
      this.dataModal.open = false;
      this.confirmModal = {
        open: true,
        title: 'Delete everything?',
        message: 'All decks, cards, and study results will be removed from this browser.',
        confirmLabel: 'Delete all data',
        action: 'resetAll',
        id: null,
      };
      this.focusRef('confirmCancel');
    },

    runConfirmedAction() {
      const { action, id } = this.confirmModal;

      if (action === 'deck') {
        this.decks = this.decks.filter((deck) => deck.id !== id);
        if (this.activeDeckId === id) {
          this.goHome();
        }
        this.persist();
        this.closeConfirm();
        this.notify('Deck deleted.');
        return;
      }

      if (action === 'card' && this.activeDeck) {
        this.activeDeck.cards = this.activeDeck.cards.filter((card) => card.id !== id);
        this.persist();
        this.closeConfirm();
        this.notify('Card deleted.');
        return;
      }

      if (action === 'resetDeck' && this.activeDeck) {
        this.activeDeck.cards.forEach((card) => {
          card.seen = 0;
          card.correct = 0;
          card.lastReviewedAt = null;
        });
        this.persist();
        this.closeConfirm();
        this.notify('Deck progress reset.');
        return;
      }

      if (action === 'resetAll') {
        this.decks = [];
        this.persist();
        this.closeConfirm();
        this.goHome();
        this.notify('All data deleted.');
      }
    },

    /* ------------------------------ study session ------------------------------ */

    startStudy(deckId) {
      const deck = this.decks.find((item) => item.id === deckId);
      if (!deck) return;

      if (deck.cards.length === 0) {
        this.notify('Add at least one card before studying.');
        return;
      }

      this.activeDeckId = deck.id;
      this.beginSession(deck.cards.map((card) => card.id));
      this.notify(`${deck.cards.length} card${deck.cards.length === 1 ? '' : 's'} shuffled.`);
    },

    beginSession(cardIds) {
      if (cardIds.length === 0) return;

      this.session = {
        cards: shuffle(cardIds),
        index: 0,
        flipped: false,
        correct: 0,
        missed: [],
        finished: false,
        startedAt: nowIso(),
      };
      this.view = 'study';
      this.deckMenuOpen = false;
      this.scrollTop();
      window.setTimeout(() => {
        const area = this.$refs.studyArea;
        if (area && typeof area.focus === 'function') {
          area.focus({ preventScroll: true });
        }
      }, 60);
    },

    flip() {
      if (!this.session || this.session.finished) return;
      this.session.flipped = !this.session.flipped;
    },

    rate(known) {
      if (!this.session || this.session.finished || !this.session.flipped) return;
      const card = this.sessionCard;
      if (!card) return;

      card.seen += 1;
      card.lastReviewedAt = nowIso();

      if (known) {
        card.correct += 1;
        this.session.correct += 1;
      } else {
        this.session.missed.push(card.id);
      }

      this.persist();

      if (this.session.index + 1 >= this.session.cards.length) {
        this.session.finished = true;
        return;
      }

      this.session.index += 1;
      this.session.flipped = false;
    },

    studyMissed() {
      if (!this.session || this.session.missed.length === 0) return;
      this.beginSession(this.session.missed);
      this.notify('Missed cards reshuffled. Take your time.');
    },

    endStudy() {
      this.session = null;
      this.view = this.activeDeck ? 'deck' : 'decks';
      this.scrollTop();
    },

    backToDeck() {
      this.session = null;
      this.view = this.activeDeck ? 'deck' : 'decks';
      this.scrollTop();
    },

    /* ------------------------------ import / export ------------------------------ */

    openDataModal() {
      this.dataModal.open = true;
      this.dataModal.error = '';
      this.dataModal.notice = '';
      this.focusRef('dataClose');
    },

    closeDataModal() {
      this.dataModal.open = false;
      this.dataModal.importText = '';
      this.dataModal.error = '';
      this.dataModal.notice = '';
    },

    exportData() {
      if (this.decks.length === 0) {
        this.dataModal.error = 'There is nothing to export yet.';
        return;
      }

      const payload = JSON.stringify(
        { version: DATA_VERSION, exportedAt: nowIso(), decks: this.decks },
        null,
        2
      );
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const date = new Date().toISOString().slice(0, 10);

      link.href = url;
      link.download = `studydeck-backup-${date}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.notify('Backup downloaded.');
    },

    async importFile(event) {
      const input = event.target;
      const file = input.files && input.files[0];
      if (!file) return;

      try {
        const text = await file.text();
        this.importJson(text);
      } catch {
        this.dataModal.error = 'That file could not be read as JSON.';
      } finally {
        input.value = '';
      }
    },

    importPastedData() {
      this.importJson(this.dataModal.importText);
    },

    importJson(text) {
      this.dataModal.error = '';
      this.dataModal.notice = '';

      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch {
        this.dataModal.error = 'That text is not valid JSON. Check for a missing quote or comma.';
        return;
      }

      const rawDecks = Array.isArray(parsed) ? parsed : parsed?.decks;
      if (!parsed || typeof parsed !== "object" || !Array.isArray(rawDecks)) {
        this.dataModal.error = 'The backup needs a "decks" array.';
        return;
      }

      const imported = rawDecks
        .map(normalizeDeck)
        .filter(Boolean)
        .map((deck) => ({
          ...deck,
          id: makeId('deck'),
          cards: deck.cards.map((card) => ({ ...card, id: makeId('card') })),
        }));

      if (imported.length === 0) {
        this.dataModal.error = 'No valid decks were found in that backup.';
        return;
      }

      this.decks = [...imported, ...this.decks];
      this.persist();
      this.dataModal.importText = '';
      const cardCount = imported.reduce((total, deck) => total + deck.cards.length, 0);
      this.dataModal.notice = `Imported ${imported.length} deck${imported.length === 1 ? '' : 's'} and ${cardCount} card${cardCount === 1 ? '' : 's'}.`;
      this.notify('Backup imported.');
    },

    /* ------------------------------ keyboard ------------------------------ */

    onKeydown(event) {
      const target = event.target;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === 'Escape') {
        if (this.confirmModal.open) return this.closeConfirm();
        if (this.cardModal.open) return this.closeCardModal();
        if (this.deckModal.open) return this.closeDeckModal();
        if (this.dataModal.open) return this.closeDataModal();
        if (this.deckMenuOpen) {
          this.deckMenuOpen = false;
          return;
        }
        if (this.view === 'study') return this.endStudy();
        if (this.view === 'deck') return this.goHome();
        return;
      }

      if (this.anyModalOpen || typing || this.view !== 'study' || !this.session) return;
      if (this.session.finished) return;

      // Let focused buttons handle Enter and Space themselves.
      if ((event.key === 'Enter' || event.key === ' ') && target.closest && target.closest('button')) {
        return;
      }

      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        this.flip();
      } else if (this.session.flipped && (event.key === '1' || event.key === 'ArrowRight')) {
        event.preventDefault();
        this.rate(true);
      } else if (this.session.flipped && (event.key === '2' || event.key === 'ArrowLeft')) {
        event.preventDefault();
        this.rate(false);
      }
    },
  }));
});
