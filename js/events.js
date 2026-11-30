import { fetchEvents, isSupabaseConfigured } from './supabase.js';

function getLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createEventItem(event, index) {
  const startsAt = new Date(event.starts_at);
  if (Number.isNaN(startsAt.getTime())) {
    throw new Error(`Nieprawidłowa data wydarzenia: ${event.id}`);
  }

  const item = document.createElement('article');
  item.className = `event-item${index === 0 ? ' featured' : ''}`;
  item.dataset.date = getLocalDate(startsAt);

  const time = document.createElement('time');
  time.dateTime = event.starts_at;

  const day = document.createElement('strong');
  day.textContent = String(startsAt.getDate()).padStart(2, '0');
  const month = document.createElement('span');
  month.textContent = new Intl.DateTimeFormat('pl-PL', { month: 'short' })
    .format(startsAt)
    .replace('.', '')
    .toUpperCase();
  time.append(day, month);

  const details = document.createElement('div');
  const category = document.createElement('p');
  category.textContent = event.category;
  const title = document.createElement('h3');
  title.textContent = event.title;
  const summary = document.createElement('span');
  const eventTime = new Intl.DateTimeFormat('pl-PL', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(startsAt);
  summary.textContent = `${eventTime} · ${event.location}`;
  details.append(category, title, summary);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'event-arrow';
  button.setAttribute('aria-label', `Zobacz ${event.title}`);
  button.textContent = '↗';

  item.append(time, details, button);
  return item;
}

export async function initEvents() {
  const eventsList = document.querySelector('#eventsList');
  if (!eventsList || !isSupabaseConfigured()) return;

  try {
    const events = await fetchEvents();
    const items = events.map(createEventItem);

    eventsList.replaceChildren();
    const label = document.createElement('p');
    label.className = 'list-label';
    label.textContent = 'Nadchodzące';
    eventsList.appendChild(label);

    if (items.length) {
      eventsList.append(...items);
    } else {
      const emptyState = document.createElement('p');
      emptyState.textContent = 'Brak nadchodzących wydarzeń.';
      eventsList.appendChild(emptyState);
    }
  } catch (error) {
    console.error('Nie udało się pobrać wydarzeń z Supabase. Wyświetlam dane przykładowe.', error);
  }
}
