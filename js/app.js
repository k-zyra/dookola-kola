import { initCalendar } from './calendar.js';
import { initNavigation } from './navigation.js';
import { initGallery } from './gallery.js';
import { initSuggestionForm } from './suggestion.js';
import { loadPageFragments } from './pageFragments.js';
import { initEvents } from './events.js';

await loadPageFragments();

initNavigation();
await initEvents();
initCalendar();
initGallery();
initSuggestionForm();
