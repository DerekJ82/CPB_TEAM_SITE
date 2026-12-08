// ─── Entry Point ─────────────────────────────────────────────────────────────

function doGet(e) {
  var action = e && e.parameter && e.parameter.action;
  if (action === 'submitAdventGuess')  return _adventSubmitGuess(e.parameter);
  if (action === 'getAdventGuesses')   return _adventGetGuesses();
  if (action === 'adventAdminTracker') return _serveAdventAdminTracker();
  if (action === 'getAdventAdminData') return _adventGetGuesses();

  var meetingId = e && e.parameter && e.parameter.meeting;

  if (meetingId) {
    var resolvedId = (!meetingId || meetingId === 'current') ? MEETINGS[0].id : meetingId;
    var isCurrentMeeting = (resolvedId === MEETINGS[0].id);

    if (isCurrentMeeting) {
      var isReleased = PropertiesService.getScriptProperties().getProperty('NOVEMBER_2026_RELEASED') === 'true';
      var CURRENT_ALLOWED = ['derek.johnson@telus.com'];
      var userEmail = (Session.getActiveUser().getEmail() || '').toLowerCase();
      if (!isReleased && CURRENT_ALLOWED.indexOf(userEmail) === -1) {
        return HtmlService.createHtmlOutput(
          '<!DOCTYPE html><html><head><meta charset="UTF-8">' +
          '<meta name="viewport" content="width=device-width,initial-scale=1">' +
          '<title>Access Restricted</title>' +
          '<style>body{margin:0;font-family:"Helvetica Neue",Arial,sans-serif;background:#0a0a1e;' +
          'display:flex;align-items:center;justify-content:center;min-height:100vh;color:#fff;}' +
          '.box{text-align:center;padding:48px 32px;max-width:420px;}' +
          '.icon{font-size:48px;margin-bottom:20px;}' +
          'h1{font-size:24px;font-weight:900;letter-spacing:-.02em;margin:0 0 12px;}' +
          'p{font-size:14px;line-height:1.6;color:rgba(255,255,255,.6);margin:0;}' +
          '</style></head><body>' +
          '<div class="box"><div class="icon">🔒</div>' +
          '<h1>Not yet available</h1>' +
          '<p>This meeting page will be accessible to the full team after the session wraps up.</p>' +
          '</div></body></html>'
        ).setTitle('Access Restricted')
         .setSandboxMode(HtmlService.SandboxMode.IFRAME);
      }
    }

    var file = _getMeetingFile(meetingId);
    var tpl = HtmlService.createTemplateFromFile(file);
    tpl.execUrl = ScriptApp.getService().getUrl();
    return tpl.evaluate()
      .setTitle('EPB Team Meeting')
      .setSandboxMode(HtmlService.SandboxMode.IFRAME)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }

  var tmpl = HtmlService.createTemplateFromFile('index');
  var props = PropertiesService.getScriptProperties();
  tmpl.isAdmin = _isAdminUser();
  tmpl.execUrl = ScriptApp.getService().getUrl();
  tmpl.teamCardData = props.getProperty('TEAM_CARD_DATA') || '{}';
  tmpl.petCardData  = props.getProperty('PET_CARD_DATA')  || '{}';
  tmpl.calendarData  = JSON.stringify(getCalendarData()).replace(/<\/script/gi, '<\\/script');
  tmpl.tasksData     = getTasksData();
  var _sheetId = props.getProperty('TEAM_SHEET_ID') || props.getProperty('TASKS_SHEET_ID');
  tmpl.tasksSheetUrl = _sheetId ? 'https://docs.google.com/spreadsheets/d/' + _sheetId : '';
  tmpl.pulsecheck2026Data = JSON.stringify(PULSECHECK_2026_DATA).replace(/<\/script/gi, '<\\/script');
  tmpl.accountabilityData = JSON.stringify(getAccountabilityData()).replace(/<\/script/gi, '<\\/script');
  tmpl.accountabilityKb   = JSON.stringify(getAccountabilityKnowledge()).replace(/<\/script/gi, '<\\/script');
  tmpl.userEmail = Session.getActiveUser().getEmail() || '';
  return tmpl.evaluate()
    .setTitle('EPB Team Site')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}


// ─── Advent Calendar — Guess Storage ─────────────────────────────────────────
// Guesses are submitted via GET from the static GitHub Pages calendar so we
// avoid CORS/redirect issues with POST. Data lands in the "Advent Guesses" tab
// of TEAM_SHEET_ID. Each row: Timestamp | Name | Day | Guess

function _adventSubmitGuess(params) {
  try {
    var props   = PropertiesService.getScriptProperties();
    var sheetId = props.getProperty('TEAM_SHEET_ID');
    if (!sheetId) return _jsonOut({ error: 'TEAM_SHEET_ID not configured' });

    var ss  = SpreadsheetApp.openById(sheetId);
    var tab = ss.getSheetByName('Advent Guesses');
    if (!tab) {
      tab = ss.insertSheet('Advent Guesses');
      tab.appendRow(['Timestamp', 'Name', 'Day', 'Guess']);
      tab.getRange('1:1').setFontWeight('bold')
         .setBackground('#4b286d').setFontColor('#ffffff');
      tab.setColumnWidth(1, 180);
      tab.setColumnWidth(2, 160);
      tab.setColumnWidth(3, 60);
      tab.setColumnWidth(4, 320);
    }

    tab.appendRow([
      new Date().toISOString(),
      String(params.name  || 'Anonymous'),
      parseInt(params.day, 10) || 0,
      String(params.guess || '')
    ]);

    return _jsonOut({ ok: true });
  } catch (err) {
    return _jsonOut({ error: err.toString() });
  }
}

function _adventGetGuesses() {
  try {
    var FORM_SHEET_ID = '1ekc3MKT6CqGPCG_Ml83uca6Pof3oNvAR10INwsoX7Bg';
    var ss  = SpreadsheetApp.openById(FORM_SHEET_ID);
    var tab = ss.getSheetByName('Form Responses 1');
    if (!tab || tab.getLastRow() < 2) return _jsonOut([]);

    // Form columns: Timestamp | Name | Day | Word Guess
    var rows = tab.getDataRange().getValues().slice(1);
    var data = rows.map(function(r) {
      return { timestamp: r[0], name: r[1], day: r[2], guess: r[3] };
    });
    return _jsonOut(data);
  } catch (err) {
    return _jsonOut({ error: err.toString() });
  }
}

function _serveAdventAdminTracker() {
  return HtmlService.createHtmlOutputFromFile('AdventAdminTracker')
    .setTitle('Advent Admin Tracker — CPB 2026')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getAdventAdminData() {
  try {
    var FORM_SHEET_ID = '1ekc3MKT6CqGPCG_Ml83uca6Pof3oNvAR10INwsoX7Bg';
    var ss  = SpreadsheetApp.openById(FORM_SHEET_ID);
    var tab = ss.getSheetByName('Form Responses 1');
    if (!tab || tab.getLastRow() < 2) return [];
    var rows = tab.getDataRange().getValues().slice(1);
    return rows.map(function(r) {
      return { timestamp: r[0] ? r[0].toString() : '', name: String(r[1]).trim(), day: String(r[2]).trim(), guess: String(r[3]).trim() };
    });
  } catch (err) {
    return [];
  }
}

function _jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}


// ─── Team Meetings ────────────────────────────────────────────────────────────

var MEETINGS = [
  {
    id: 'november-2026',
    title: 'November Team Meeting',
    date: 'November 26, 2026',
    description: 'Toronto meeting: land acknowledgement, Angie\'s presentation, key dates & budget milestones, and a cross-site scavenger hunt.',
    file: 'meeting-november-2026'
  },
  {
    id: 'july-2026',
    title: 'July Team Meeting',
    date: 'July 2026',
    description: 'AMA on org announcement, dashboard presentations by Jonathan Hu & Jonathan Lum.',
    file: 'meeting-july-2026'
  },
  {
    id: 'june-2026',
    title: 'June Team Meeting',
    date: 'June 2026',
    description: 'Growth story, 4 strategic pillars, team wins, and 2027 targets.',
    file: 'meeting-june-2026'
  },
  {
    id: 'april-2026',
    title: 'April 2026 Team Meeting',
    date: 'April 2026',
    description: 'AI Innovation & 45-Minute Breakout Challenge',
    file: 'meeting-april-2026'
  }
];

function _getMeetingFile(meetingId) {
  if (!meetingId || meetingId === 'current') return MEETINGS[0].file;
  for (var i = 0; i < MEETINGS.length; i++) {
    if (MEETINGS[i].id === meetingId) return MEETINGS[i].file;
  }
  return MEETINGS[0].file;
}

function getMeetingsManifest() {
  return MEETINGS;
}

// Run once to delete the orphaned sendDailyPulseCheckNudge trigger.
function deleteOrphanedPulseCheckTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'sendDailyPulseCheckNudge') {
      ScriptApp.deleteTrigger(t);
      Logger.log('Deleted orphaned trigger: sendDailyPulseCheckNudge');
    }
  });
}

// Run once from the Apps Script editor to schedule the Nov 25 access release.
function createNovemberReleaseTrigger() {
  ScriptApp.newTrigger('releaseNovemberMeeting')
    .timeBased()
    .at(new Date(2026, 10, 27, 0, 5)) // Nov 27, 2026 at 00:05 script timezone
    .create();
  Logger.log('Trigger created: releaseNovemberMeeting will fire Nov 25 2026 at 00:05');
}

function releaseNovemberMeeting() {
  PropertiesService.getScriptProperties().setProperty('NOVEMBER_2026_RELEASED', 'true');
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'releaseNovemberMeeting') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  Logger.log('November 2026 meeting released to all site users.');
}

function saveNoteToSheet(section, noteText) {
  var props = PropertiesService.getUserProperties();
  var sheetId = props.getProperty('MEETING_NOTES_SHEET_ID');
  var doc, sheet;

  if (!sheetId) {
    doc = SpreadsheetApp.create('S&P Leadership Team - Meeting Notes & Actions');
    sheet = doc.getActiveSheet();
    sheet.appendRow(['Timestamp', 'Agenda Section', 'Action Item / Note']);
    sheet.getRange('A1:C1').setFontWeight('bold').setBackground('#4b286d').setFontColor('white');
    sheet.setColumnWidth(1, 150);
    sheet.setColumnWidth(2, 200);
    sheet.setColumnWidth(3, 500);
    props.setProperty('MEETING_NOTES_SHEET_ID', doc.getId());
  } else {
    try {
      doc = SpreadsheetApp.openById(sheetId);
      sheet = doc.getActiveSheet();
    } catch (ex) {
      doc = SpreadsheetApp.create('S&P Leadership Team - Meeting Notes & Actions');
      sheet = doc.getActiveSheet();
      sheet.appendRow(['Timestamp', 'Agenda Section', 'Action Item / Note']);
      sheet.getRange('A1:C1').setFontWeight('bold').setBackground('#4b286d').setFontColor('white');
      props.setProperty('MEETING_NOTES_SHEET_ID', doc.getId());
    }
  }

  sheet.appendRow([new Date(), section, noteText]);
  return doc.getUrl();
}


// ─── Team Site Input Form ─────────────────────────────────────────────────────
// Run this function once from the Apps Script editor to generate the Google Form.
// The edit URL and shareable respondent URL are logged to the Execution Log.

function createTeamInputForm() {
  var form = FormApp.create('EPB S&P Team — Tell Us About You (& Your Pet!)');

  form.setDescription(
    'Help us fill out the EPB Team Site! This form has two parts:\n\n' +
    '1. Your Baseball Card — a few fun facts that appear when teammates click your card on the roster.\n' +
    '2. Furry Friends (optional) — if you have a pet you\'d like featured on the site, we\'d love to include them!\n\n' +
    'Your answers will be added to the site by Derek. Thanks for playing along! ⚾'
  );

  form.setCollectEmail(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Thanks! Your answers have been received and will be added to the EPB Team Site shortly.');

  // ── Section 1: Baseball Card ──────────────────────────────────────────────

  form.addSectionHeaderItem()
    .setTitle('⚾ Your Baseball Card')
    .setHelpText('These stats show up when teammates click your card on the Team Roster.');

  form.addTextItem()
    .setTitle('Your Name')
    .setHelpText('First and last name as it appears on your roster card (e.g., Derek Johnson).')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Walk-Up Song')
    .setHelpText('The song that plays as you stride to the plate. (e.g., Minuet in G)')
    .setRequired(true);

  form.addTextItem()
    .setTitle('GOAT Vacation Spot')
    .setHelpText('Your greatest-of-all-time destination — visited or on the bucket list. (e.g., Laos)')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Fun Fact')
    .setHelpText('Something surprising, obscure, or delightfully random about yourself. (e.g., 1993 Mosquito Provincial Champion)')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Pre-Game Meal')
    .setHelpText('What do you eat before a big day? (e.g., Pizza)')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Home Turf')
    .setHelpText('The city or neighbourhood you call home. (e.g., Vancouver BC)')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Rookie Card Year')
    .setHelpText('The year you joined TELUS. (e.g., 2012)')
    .setRequired(true);

  // ── Section 2: Furry Friends (optional) ──────────────────────────────────

  form.addPageBreakItem()
    .setTitle('🐾 Furry Friends (Optional)')
    .setHelpText(
      'Got a pet? We\'d love to add them to the Furry Friends section of the team site!\n\n' +
      'Leave everything below blank if you\'d rather skip this part — no pressure.\n\n' +
      'For reference, here\'s how Ruff\'s profile reads:\n\n' +
      '"Ruff joined the EPB S&P team on September 8, 2025 and hasn\'t left Derek\'s side since. ' +
      'He specialises in morale-boosting zoomies, strategic napping, and unconditional positive regard. ' +
      'Currently negotiating for a treat allowance in the next budget cycle."'
    );

  form.addTextItem()
    .setTitle('Pet Name')
    .setHelpText('What\'s your pet\'s name? (e.g., Ruff)')
    .setRequired(false);

  form.addTextItem()
    .setTitle('Playful Title')
    .setHelpText('Give your pet a fun corporate-sounding job title. (e.g., Chief Barketing Officer)')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Pet Bio')
    .setHelpText(
      'Write 2–3 sentences in the style of the Ruff example above — when they joined the team, ' +
      'what they "specialise" in, and a funny current status or ambition.'
    )
    .setRequired(false);

  form.addTextItem()
    .setTitle('Your Name (for the "Owner" field)')
    .setHelpText('Just your first name, so we can attribute the pet card correctly. (e.g., Derek)')
    .setRequired(false);

  // Photo upload requires Drive scope and can only be enabled on domain-restricted forms.
  // Instead, direct respondents to send the photo separately.
  form.addParagraphTextItem()
    .setTitle('Pet Photo')
    .setHelpText(
      'Google Forms doesn\'t support photo uploads here. ' +
      'Please send a clear photo of your pet directly to Derek via Teams or email after submitting this form.'
    )
    .setRequired(false);

  // Link responses to a new Sheet and store its ID for syncTeamData()
  var responseSheet = SpreadsheetApp.create('EPB Team Site — Input Form Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, responseSheet.getId());
  PropertiesService.getScriptProperties().setProperty('FORM_RESPONSE_SHEET_ID', responseSheet.getId());

  Logger.log('Form created successfully.');
  Logger.log('Edit URL:       ' + form.getEditUrl());
  Logger.log('Respondent URL: ' + form.getPublishedUrl());
}


// ─── Sync Survey Responses → Team Card Data ───────────────────────────────────
// Run this function from the Apps Script editor after responses come in.
// It reads the Form response Sheet, builds a name-keyed lookup of baseball
// card stats, and stores it in Script Properties so doGet can inject it into
// the page. The site picks up the latest data on next load — no HTML editing.
//
// Expected response Sheet columns (auto-created by the Form):
//   A: Timestamp  B: Email  C: Your Name  D: Walk-Up Song  E: GOAT Vacation Spot
//   F: Fun Fact   G: Pre-Game Meal  H: Home Turf  I: Rookie Card Year

function syncTeamData() {
  var sheetId = PropertiesService.getScriptProperties().getProperty('FORM_RESPONSE_SHEET_ID');
  if (!sheetId) {
    Logger.log('ERROR: FORM_RESPONSE_SHEET_ID not set. Run createTeamInputForm() first.');
    return;
  }

  var ss    = SpreadsheetApp.openById(sheetId);
  var sheet = ss.getSheets()[0]; // Form responses always land on the first sheet
  var rows  = sheet.getDataRange().getValues();

  if (rows.length < 2) {
    Logger.log('No responses yet.');
    return;
  }

  // Normalise headers to find column positions by name (robust to column reordering)
  var headers = rows[0].map(function(h) { return String(h).trim().toLowerCase(); });
  function col(name) { return headers.indexOf(name); }

  var iName      = col('your name');
  var iSong      = col('walk-up song');
  var iGateway   = col('goat vacation spot');
  var iReport    = col('fun fact');
  var iMeal      = col('pre-game meal');
  var iTurf      = col('home turf');
  var iRookie    = col('rookie card year');
  var iPetName   = col('pet name');
  var iPetRole   = col('playful title');
  var iPetBio    = col('pet bio');
  var iPetOwner  = col('your name (for the "owner" field)');

  if (iName === -1) {
    Logger.log('ERROR: Could not find "Your Name" column. Check the response sheet headers.');
    return;
  }

  // Build maps keyed by normalised name → data.
  // If a person submitted multiple times, the latest row wins.
  var cardData = {};
  var petData  = {};

  for (var i = 1; i < rows.length; i++) {
    var row  = rows[i];
    var name = String(row[iName]).trim();
    if (!name) continue;

    cardData[name.toLowerCase()] = {
      name:    name,
      song:    iSong    >= 0 ? String(row[iSong]).trim()    : '',
      gateway: iGateway >= 0 ? String(row[iGateway]).trim() : '',
      report:  iReport  >= 0 ? String(row[iReport]).trim()  : '',
      meal:    iMeal    >= 0 ? String(row[iMeal]).trim()    : '',
      turf:    iTurf    >= 0 ? String(row[iTurf]).trim()    : '',
      rookie:  iRookie  >= 0 ? String(row[iRookie]).trim()  : ''
    };

    // Only capture pet data if the respondent named their pet
    var petName = iPetName >= 0 ? String(row[iPetName]).trim() : '';
    if (petName) {
      var ownerFirst = iPetOwner >= 0 ? String(row[iPetOwner]).trim() : name.split(' ')[0];
      petData[ownerFirst.toLowerCase()] = {
        petName: petName,
        role:    iPetRole >= 0 ? String(row[iPetRole]).trim() : '',
        bio:     iPetBio  >= 0 ? String(row[iPetBio]).trim()  : '',
        owner:   ownerFirst
      };
    }
  }

  var props = PropertiesService.getScriptProperties();
  props.setProperty('TEAM_CARD_DATA', JSON.stringify(cardData));
  props.setProperty('PET_CARD_DATA',  JSON.stringify(petData));

  Logger.log('Sync complete. ' + Object.keys(cardData).length + ' team member(s) updated:');
  Object.keys(cardData).forEach(function(k) { Logger.log('  • ' + cardData[k].name); });
  if (Object.keys(petData).length) {
    Logger.log(Object.keys(petData).length + ' pet(s) updated:');
    Object.keys(petData).forEach(function(k) { Logger.log('  • ' + petData[k].petName + ' (Owner: ' + petData[k].owner + ')'); });
  }
}


// ─── Calendar Data ────────────────────────────────────────────────────────────
// Merges events from Derek's Google Calendar (next 90 days) with rows from an
// optional CALENDAR_EVENTS_SHEET_ID Sheet (Date | Title | Type | Owner | Notes).
// Set CALENDAR_EVENTS_SHEET_ID in Script Properties to enable the Sheet source.

// ─── Calendar Data ────────────────────────────────────────────────────────────
// Reads from the "Team Calendar" tab of TEAM_SHEET_ID (falls back to the
// first sheet of CALENDAR_EVENTS_SHEET_ID for backward compat).
// Populate the sheet by running syncTeamCalendar() from the Apps Script editor,
// or add rows manually — the Source column ("auto" / blank) is ignored here.

function getCalendarData() {
  var cache    = CacheService.getScriptCache();
  var cacheKey = 'cal_data_v11';
  try {
    var hit = cache.get(cacheKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  var events   = [];
  var calError = null;
  var now      = new Date();
  var tz       = Session.getScriptTimeZone();
  var props    = PropertiesService.getScriptProperties();
  var sheetId  = props.getProperty('TEAM_SHEET_ID') || props.getProperty('CALENDAR_EVENTS_SHEET_ID');

  if (!sheetId) {
    calError = 'No TEAM_SHEET_ID set. Run setupTeamSheet() then syncTeamCalendar() from the Apps Script editor.';
  } else {
    try {
      var ss  = SpreadsheetApp.openById(sheetId);
      var tab = ss.getSheetByName('Team Calendar') || ss.getSheets()[0];
      var rows = tab.getDataRange().getValues();
      if (rows.length > 1) {
        var headers = rows[0].map(function(h) { return String(h).trim().toLowerCase(); });
        var iDate   = headers.indexOf('date');
        var iTime   = headers.indexOf('time');
        var iTitle  = headers.indexOf('title');
        var iType   = headers.indexOf('type');
        var iOwner  = headers.indexOf('owner');
        var iNotes  = headers.indexOf('notes');
        // Monday 00:00:00 of the current week as a yyyy-MM-dd string (timezone-safe)
        var weekStartDate = new Date(now);
        var dowNow = weekStartDate.getUTCDay(); // server runs UTC; adjust to Mon-based
        // Compute Monday in UTC then format in script tz for string comparison
        weekStartDate.setUTCHours(0, 0, 0, 0);
        weekStartDate.setUTCDate(weekStartDate.getUTCDate() - (dowNow === 0 ? 6 : dowNow - 1));
        var weekStartStr = Utilities.formatDate(weekStartDate, tz, 'yyyy-MM-dd');
        var todayStr     = Utilities.formatDate(now, tz, 'yyyy-MM-dd');

        for (var i = 1; i < rows.length; i++) {
          var row = rows[i];
          var raw = iDate >= 0 ? row[iDate] : '';
          if (!raw) continue;
          var d = raw instanceof Date ? raw : new Date(raw);
          if (isNaN(d.getTime())) continue;
          var eventDateStr = Utilities.formatDate(d, tz, 'yyyy-MM-dd');
          if (eventDateStr < weekStartStr) continue;

          // isPast: true only when the event's date+time is before now
          var isPast;
          if (eventDateStr < todayStr) {
            isPast = true;
          } else if (eventDateStr > todayStr) {
            isPast = false;
          } else {
            // Same day — Sheets time values are Date objects anchored to Dec 30 1899;
            // compare HH:mm strings in the same timezone to avoid epoch comparison trap
            var tRaw = iTime >= 0 ? row[iTime] : null;
            if (tRaw instanceof Date) {
              isPast = Utilities.formatDate(tRaw, tz, 'HH:mm') < Utilities.formatDate(now, tz, 'HH:mm');
            } else {
              isPast = false;
            }
          }

          events.push({
            date:      eventDateStr,
            dateLabel: Utilities.formatDate(d, tz, 'MMM d'),
            time:      (function() {
              if (iTime < 0 || !row[iTime]) return '';
              var t = row[iTime];
              return t instanceof Date ? Utilities.formatDate(t, tz, 'h:mm a') : String(t).trim();
            })(),
            title:     iTitle >= 0 ? String(row[iTitle]).trim() : '',
            type:      iType  >= 0 ? String(row[iType]).trim()  : 'Team Calendar',
            owner:     iOwner >= 0 ? String(row[iOwner]).trim() : '',
            notes:     iNotes >= 0 ? String(row[iNotes]).trim() : '',
            isPast:    isPast
          });
        }
        events.sort(function(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
      }
      Logger.log('getCalendarData: ' + events.length + ' upcoming events from sheet');
    } catch (ex) {
      Logger.log('getCalendarData sheet error: ' + ex);
      calError = String(ex);
    }
  }

  var resultObj = { events: events, calError: calError };
  try { cache.put(cacheKey, JSON.stringify(resultObj), 900); } catch (e) {}
  return resultObj;
}

// Called by the client-side refresh button: syncs calendar → sheet, then returns fresh data.
function syncAndGetCalendarData() {
  syncTeamCalendar();
  return getCalendarData();
}


// ─── Sync Team Calendar to Sheet ─────────────────────────────────────────────
// Reads Peacock-colored (color '7') events from derek.johnson@telus.com and
// writes them as "auto" rows in the "Team Calendar" tab of TEAM_SHEET_ID.
// Manually-added rows (Source column blank or not "auto") are preserved.
//
// Run this from the Apps Script editor (▶ Run > syncTeamCalendar) whenever
// you want to refresh, or set a daily time-based trigger via:
//   Triggers > Add Trigger > syncTeamCalendar > Time-driven > Day timer.

function syncTeamCalendar() {
  var sheetId = PropertiesService.getScriptProperties().getProperty('TEAM_SHEET_ID');
  if (!sheetId) { Logger.log('syncTeamCalendar: TEAM_SHEET_ID not set — run setupTeamSheet() first.'); return; }

  var ss  = SpreadsheetApp.openById(sheetId);
  var tab = ss.getSheetByName('Team Calendar');
  if (!tab) { Logger.log('syncTeamCalendar: "Team Calendar" tab not found — run setupTeamSheet() first.'); return; }

  var now = new Date();
  var tz  = Session.getScriptTimeZone();
  // Fetch from Monday of the current week so events added earlier this week are included
  var weekStart = new Date(now);
  var dow = weekStart.getUTCDay();
  weekStart.setUTCHours(0, 0, 0, 0);
  weekStart.setUTCDate(weekStart.getUTCDate() - (dow === 0 ? 6 : dow - 1));
  var end = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

  // Preserve manually-added rows (Source column blank or not "auto")
  var existing = tab.getDataRange().getValues();
  var headers  = existing[0];
  var srcIdx   = headers.map(function(h) { return String(h).trim().toLowerCase(); }).indexOf('source');
  var manualRows = existing.slice(1).filter(function(row) {
    var src = srcIdx >= 0 ? String(row[srcIdx]).trim().toLowerCase() : '';
    return src !== 'auto';
  });

  // Fetch Peacock ('7') events from Derek's primary calendar
  var autoRows = [];
  try {
    var cal = CalendarApp.getCalendarById('derek.johnson@telus.com');
    if (!cal) throw new Error('Calendar derek.johnson@telus.com not found.');
    cal.getEvents(weekStart, end).forEach(function(ev) {
      if (ev.getColor() !== '7') return;
      var start = ev.getStartTime();
      autoRows.push([
        Utilities.formatDate(start, tz, 'yyyy-MM-dd'),
        Utilities.formatDate(start, tz, 'h:mm a'),
        ev.getTitle(),
        'Team Calendar',
        ((ev.getCreators() || [])[0] || ''),
        (ev.getDescription() || '').replace(/<[^>]*>/g, '').trim(),
        'auto'
      ]);
    });
    autoRows.sort(function(a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  } catch (ex) {
    Logger.log('syncTeamCalendar calendar error: ' + ex);
  }

  // Rewrite sheet: header + auto rows + manual rows
  var allRows = [headers].concat(autoRows).concat(manualRows);
  tab.clearContents();
  tab.getRange(1, 1, allRows.length, headers.length).setValues(allRows);

  // Invalidate cache so the next page load gets fresh data
  try { CacheService.getScriptCache().remove('cal_data_v11'); } catch (e) {}

  Logger.log('syncTeamCalendar: wrote ' + autoRows.length + ' auto + ' + manualRows.length + ' manual rows.');
}


// ─── One-time Sheet Setup ─────────────────────────────────────────────────────
// Creates a new "CPB Team Site Data" spreadsheet with "Team Calendar" and
// "Tasks" tabs, saves the ID as TEAM_SHEET_ID, and migrates any existing
// tasks from TASKS_SHEET_ID.  Run once from the Apps Script editor.

function setupTeamSheet() {
  var props = PropertiesService.getScriptProperties();

  // If already set, report and bail
  var existing = props.getProperty('TEAM_SHEET_ID');
  if (existing) {
    Logger.log('setupTeamSheet: TEAM_SHEET_ID already set → ' +
      'https://docs.google.com/spreadsheets/d/' + existing);
    return;
  }

  // Create the spreadsheet
  var ss = SpreadsheetApp.create('CPB Team Site Data');
  var id = ss.getId();

  // ── Team Calendar tab ──
  var calTab = ss.getActiveSheet().setName('Team Calendar');
  calTab.getRange(1, 1, 1, 7).setValues([['Date', 'Time', 'Title', 'Type', 'Owner', 'Notes', 'Source']]);
  calTab.getRange(1, 1, 1, 7).setFontWeight('bold');
  calTab.setFrozenRows(1);

  // ── Tasks tab ──
  var tasksTab = ss.insertSheet('Tasks');
  tasksTab.getRange(1, 1, 1, 6).setValues([['Task', 'Owner', 'Due Date', 'Priority', 'Status', 'Notes']]);
  tasksTab.getRange(1, 1, 1, 6).setFontWeight('bold');
  tasksTab.setFrozenRows(1);

  // Migrate existing tasks if TASKS_SHEET_ID was set
  var oldTasksId = props.getProperty('TASKS_SHEET_ID');
  var migratedRows = 0;
  if (oldTasksId) {
    try {
      var oldRows = SpreadsheetApp.openById(oldTasksId).getSheets()[0].getDataRange().getValues();
      if (oldRows.length > 1) {
        var dataRows = oldRows.slice(1).filter(function(r) { return String(r[0]).trim(); });
        if (dataRows.length) {
          tasksTab.getRange(2, 1, dataRows.length, dataRows[0].length).setValues(dataRows);
          migratedRows = dataRows.length;
        }
      }
    } catch (ex) {
      Logger.log('setupTeamSheet: could not migrate tasks — ' + ex);
    }
  }

  // Save the new sheet ID and clear the old separate property
  props.setProperty('TEAM_SHEET_ID', id);
  if (oldTasksId) props.deleteProperty('TASKS_SHEET_ID');

  var url = 'https://docs.google.com/spreadsheets/d/' + id;
  Logger.log('setupTeamSheet: created sheet → ' + url);
  Logger.log('setupTeamSheet: migrated ' + migratedRows + ' task rows from previous sheet.');
  Logger.log('Next steps: 1) run syncTeamCalendar()  2) color team events Peacock in Google Calendar  3) redeploy the web app.');
}


// ─── Tasks Data ───────────────────────────────────────────────────────────────
// Reads from the "Tasks" tab of TEAM_SHEET_ID (preferred) or the first sheet
// of TASKS_SHEET_ID (legacy).  Columns: Task | Owner | Due Date | Priority | Status | Notes

function getTasksData() {
  var tasks   = [];
  var props   = PropertiesService.getScriptProperties();
  var teamId  = props.getProperty('TEAM_SHEET_ID');
  var sheetId = teamId || props.getProperty('TASKS_SHEET_ID');
  if (!sheetId) return JSON.stringify(tasks);
  var tz = Session.getScriptTimeZone();

  try {
    var ss   = SpreadsheetApp.openById(sheetId);
    var sheet = teamId ? (ss.getSheetByName('Tasks') || ss.getSheets()[0]) : ss.getSheets()[0];
    var rows  = sheet.getDataRange().getValues();
    if (rows.length < 2) return JSON.stringify(tasks);

    var headers   = rows[0].map(function(h) { return String(h).trim().toLowerCase(); });
    var iTask     = headers.indexOf('task');
    var iOwner    = headers.indexOf('owner');
    var iDue      = headers.indexOf('due date');
    var iPriority = headers.indexOf('priority');
    var iStatus   = headers.indexOf('status');
    var iNotes    = headers.indexOf('notes');

    for (var i = 1; i < rows.length; i++) {
      var row  = rows[i];
      var task = iTask >= 0 ? String(row[iTask]).trim() : '';
      if (!task) continue;

      var dueStr = '';
      if (iDue >= 0 && row[iDue]) {
        var d = row[iDue] instanceof Date ? row[iDue] : new Date(row[iDue]);
        if (!isNaN(d)) dueStr = Utilities.formatDate(d, tz, 'yyyy-MM-dd');
      }

      tasks.push({
        task:     task,
        owner:    iOwner    >= 0 ? String(row[iOwner]).trim()                   : '',
        dueDate:  dueStr,
        priority: iPriority >= 0 ? String(row[iPriority]).trim().toLowerCase()  : '',
        status:   iStatus   >= 0 ? String(row[iStatus]).trim().toLowerCase()    : 'todo',
        notes:    iNotes    >= 0 ? String(row[iNotes]).trim()                   : ''
      });
    }
  } catch (ex) {
    Logger.log('Tasks sheet error: ' + ex);
  }

  return JSON.stringify(tasks);
}


// ─── Engagement Data ──────────────────────────────────────────────────────────
// Reads engagement survey data from the YTD 2026 tab of the engagement sheet.
// Returns an array of row objects with all core metrics, sub-metrics, and the
// three composite scores computed server-side.

var ENGAGEMENT_SHEET_ID = '1SScKVG1Zo-UdPWupq-vb4kE_WTu1P_8lMIu7WFYPsXU';

function getEngagementData() {
  // Serve from script cache when available (6-hour TTL) to avoid repeated
  // cross-spreadsheet API calls, which are the main source of load latency.
  var cache = CacheService.getScriptCache();
  try {
    var hit = cache.get('eng_ytd2026_v2');
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  try {
    var ss    = SpreadsheetApp.openById(ENGAGEMENT_SHEET_ID);
    var sheet = ss.getSheetByName('YTD 2026');
    if (!sheet) return [];

    var values = sheet.getDataRange().getValues();
    if (values.length < 2) return [];

    var results = [];
    for (var i = 1; i < values.length; i++) {
      var r = values[i];
      var rawDate = r[0];
      if (!rawDate || String(rawDate).trim() === '-----') continue;

      var eng       = _engNum(r[1]);
      var part      = _engNum(r[2]);
      var eNPS      = _engNum(r[3]);
      var recog     = _engNum(r[4]);
      var ambass    = _engNum(r[5]);
      var feedback  = _engNum(r[6]);
      var relPeers  = _engNum(r[7]);
      var relMgr    = _engNum(r[8]);
      var satis     = _engNum(r[9]);
      var align     = _engNum(r[10]);
      var happy     = _engNum(r[11]);
      var wellness  = _engNum(r[12]);
      var growth    = _engNum(r[13]);
      // r[14] is the ----- separator column

      results.push({
        date:             _formatEngDate(rawDate),
        engagement:       eng,
        participation:    part,
        participantCount: _engNum(r[41]),  // optional count column (col AP); null if not present
        eNPS:             eNPS,
        recognition:  recog,
        ambassadorship: ambass,
        feedback:     feedback,
        relPeers:     relPeers,
        relManager:   relMgr,
        satisfaction: satis,
        alignment:    align,
        happiness:    happy,
        wellness:     wellness,
        personalGrowth: growth,
        // Composite scores
        expSatis:    _engAvg([recog, ambass, feedback, satis]),
        orgCulture:  _engAvg([relPeers, relMgr]),
        growthWell:  _engAvg([align, happy, wellness, growth]),
        // Sub-metrics
        sub: {
          recogQuality:    _engNum(r[15]),
          recogFrequency:  _engNum(r[16]),
          championing:     _engNum(r[17]),
          pride:           _engNum(r[18]),
          feedbackQuality: _engNum(r[19]),
          feedbackFreq:    _engNum(r[20]),
          feedbackSuggest: _engNum(r[21]),
          peerCollab:      _engNum(r[22]),
          peerTrust:       _engNum(r[23]),
          peerComm:        _engNum(r[24]),
          mgrCollab:       _engNum(r[25]),
          mgrTrust:        _engNum(r[26]),
          mgrComm:         _engNum(r[27]),
          satisFair:       _engNum(r[28]),
          satisRole:       _engNum(r[29]),
          satisEnv:        _engNum(r[30]),
          alignValues:     _engNum(r[31]),
          alignVision:     _engNum(r[32]),
          alignEthics:     _engNum(r[33]),
          happyWork:       _engNum(r[34]),
          happyWLB:        _engNum(r[35]),
          stress:          _engNum(r[36]),
          personalHealth:  _engNum(r[37]),
          autonomy:        _engNum(r[38]),
          mastery:         _engNum(r[39]),
          purpose:         _engNum(r[40])
        }
      });
    }
    try { cache.put('eng_ytd2026_v2', JSON.stringify(results), 21600); } catch (e) {}
    return results;
  } catch (ex) {
    Logger.log('getEngagementData error: ' + ex);
    return [];
  }
}

function _engNum(v) {
  var n = parseFloat(v);
  return isNaN(n) ? null : n;
}

function _engAvg(vals) {
  var nums = vals.filter(function(v) { return v !== null && !isNaN(v); });
  if (!nums.length) return null;
  var sum = nums.reduce(function(a, b) { return a + b; }, 0);
  return Math.round((sum / nums.length) * 10) / 10;
}

function _formatEngDate(raw) {
  if (raw instanceof Date) {
    return Utilities.formatDate(raw, 'America/Vancouver', 'yyyy-MM-dd');
  }
  return String(raw).trim();
}


// ─── Pulsecheck 2026 Survey Results ──────────────────────────────────────────
// Static annual survey data injected into the page at load time via doGet().
// To update numbers, edit this constant and redeploy the web app.
// All "favorable"/"rate" values are whole-number percentages (72 = 72%).
// Delta fields are signed pp (percentage-point) differences.

var PULSECHECK_2026_DATA = {
  cycle:      '2026',
  reportDate: 'Fall 2026',

  // ── Overall KPIs ──────────────────────────────────────────────────────────
  overall: {
    favorable:     77,   // % favorable overall engagement score
    prevFavorable: 93,   // prior year (2025)
    yoyDelta:      -16,  // pp change year-over-year (positive = improvement)
    vsCompany:     -2,   // pp vs. TELUS Company Overall
    vsTop25:       -1,   // pp vs. Global Top 25% benchmark
    zone: 'Top Quartile' // 'Bottom Quartile' | 'Moderate Zone' | 'Top Quartile'
  },

  participation: {
    rate:      100, // % participation
    completed: 13,  // number of completed responses
    invited:   13,  // total invited
    prevRate:  82   // prior year participation %
  },

  // ── Engagement Distribution ───────────────────────────────────────────────
  // Values represent % of respondents in each zone (should sum to 100 each row).
  distribution: {
    current:    { highlyEngaged: 46, moderatelyEngaged: 31, passive: 15, activelyDisengaged:  8 },
    priorYear:  { highlyEngaged: 36, moderatelyEngaged: 57, passive:  7, activelyDisengaged:  0 },
    globalTop25:{ highlyEngaged: 38, moderatelyEngaged: 40, passive: 15, activelyDisengaged:  7 }
  },

  // ── Cultural Themes (14 dimensions) ──────────────────────────────────────
  // favorable  : % favorable for this dimension
  // yoy        : pp change vs. prior year (signed)
  // vsCompany  : pp vs. TELUS Company Overall (signed)
  // vsBenchmark: pp vs. Global Top 25% benchmark (signed, typically negative = below benchmark)
  themes: [
    { name: 'Customer/Client',                favorable:  79, yoy:  -2, vsCompany:  -3, vsBenchmark:  -2 },
    { name: 'Diversity & Inclusion',          favorable:  90, yoy:  -8, vsCompany:   3, vsBenchmark:   5 },
    { name: 'Leadership',                     favorable:  86, yoy:  -4, vsCompany:   3, vsBenchmark:   8 },
    { name: 'Smart Collaboration',            favorable:  81, yoy:   2, vsCompany:   6, vsBenchmark:   3 },
    { name: 'Everyday Innovation',            favorable: 100, yoy:   0, vsCompany:  18, vsBenchmark:  20 },
    { name: 'Employment Brand',               favorable:  92, yoy:  -7, vsCompany:   8, vsBenchmark:   5 },
    { name: 'Work Tasks & Influence',         favorable:  83, yoy: -13, vsCompany:   2, vsBenchmark:  -1 },
    { name: 'Focus on What Matters Most',     favorable:  77, yoy:  -5, vsCompany:  -4, vsBenchmark:  -8 },
    { name: 'Work Effectiveness',             favorable:  74, yoy: -12, vsCompany:  -8, vsBenchmark: -27 },
    { name: 'Appetite for Risk',              favorable: 100, yoy:   7, vsCompany:  26, vsBenchmark:  24 },
    { name: 'Health & Well-Being',            favorable:  79, yoy: -14, vsCompany:  -4, vsBenchmark: -13 },
    { name: 'Enabling Work',                  favorable:  75, yoy:  -8, vsCompany:  -1, vsBenchmark:   4 },
    { name: 'Career, Development & Learning', favorable:  71, yoy: -10, vsCompany:  -8, vsBenchmark:  -5 },
    { name: 'Performance, Pay & Recognition', favorable:  60, yoy:  -9, vsCompany: -14, vsBenchmark:  -3 }
  ],

  // ── Top Strengths ─────────────────────────────────────────────────────────
  strengths: [
    { pct:  92, label: 'My manager treats me with dignity and respect.',              dimension: 'Leadership' },
    { pct:  85, label: 'I feel psychologically safe speaking up without fear.',       dimension: 'Leadership' },
    { pct:  85, label: 'My teammates and I work well together.',                      dimension: 'Smart Collaboration' },
    { pct: 100, label: 'I am encouraged to try new approaches to improve how we work.', dimension: 'Everyday Innovation' },
    { pct:  92, label: 'I believe my team makes a positive difference for TELUS customers.', dimension: 'Customer/Client' },
    { pct:  85, label: 'People of diverse backgrounds and identities are valued on our team.', dimension: 'Diversity & Inclusion' },
    { pct: 100, label: 'I find ways to make my work processes more productive.',      dimension: 'Everyday Innovation' },
    { pct:  77, label: 'I feel included as a member of this team.',                   dimension: 'Diversity & Inclusion' }
  ],

  // ── Focus & Opportunity Areas ─────────────────────────────────────────────
  // dimkey: used for client-side filter pill matching
  //   'pay' | 'career' | 'health' | 'focus'
  focusAreas: [
    { label: 'Pay appropriateness',              dimension: 'Performance, Pay & Recognition', dimkey: 'pay',    favorable: 38, unfavorable: 62, yoy:   2, vsBenchmark: -28, priority: 'high'   },
    { label: 'Pay program clarity',              dimension: 'Performance, Pay & Recognition', dimkey: 'pay',    favorable: 38, unfavorable: 62, yoy: -12, vsBenchmark: -24, priority: 'high'   },
    { label: 'Career development & mentoring',   dimension: 'Career, Development & Learning', dimkey: 'career', favorable: 54, unfavorable: 46, yoy:  -3, vsBenchmark: -22, priority: 'high'   },
    { label: 'Future career outlook at TELUS',   dimension: 'Career, Development & Learning', dimkey: 'career', favorable: 54, unfavorable: 46, yoy: -17, vsBenchmark: -14, priority: 'medium' },
    { label: 'Workload manageability',           dimension: 'Health & Well-Being',            dimkey: 'health', favorable: 54, unfavorable: 46, yoy:  -3, vsBenchmark: -27, priority: 'medium' },
    { label: 'Corporate strategy communication', dimension: 'Focus on What Matters Most',     dimkey: 'focus',  favorable: 54, unfavorable: 46, yoy: -32, vsBenchmark: -12, priority: 'medium' },
    { label: 'Deliberate deprioritization',      dimension: 'Focus on What Matters Most',     dimkey: 'focus',  favorable: 62, unfavorable: 38, yoy:  -9, vsBenchmark: -10, priority: 'medium' }
  ],

  // ── Action Commitments ────────────────────────────────────────────────────
  actions: [
    {
      title:       'Quarterly Cross-Level Mentorship Program',
      description: 'Structured quarterly sessions pairing team members across levels to build career relationships and development pathways.',
      owner:       'Derek',
      timing:      'Q1 2027'
    },
    {
      title:       'Intentional 1:1 Career Conversations',
      description: 'Dedicated 1:1 format with structured career development questions — not just project updates — to address future outlook and growth concerns.',
      owner:       'All Leaders',
      timing:      'Ongoing from Jan 2027'
    },
    {
      title:       'January Deselection Session',
      description: 'Facilitated session to surface and formally commit to work we are intentionally not doing in 2027, to manage workload manageability.',
      owner:       'Derek',
      timing:      'January 2027'
    },
    {
      title:       'Monthly Bravo Recognition',
      description: 'Reinstate consistent monthly Bravo nominations to ensure visible, frequent recognition across the team.',
      owner:       'All Team',
      timing:      'Monthly from Jan 2027'
    },
    {
      title:       'Pay & Market Review',
      description: 'Escalate pay appropriateness findings to HR and the band review cycle; communicate transparently on what can and cannot change.',
      owner:       'Derek',
      timing:      'Q1 2027'
    },
    {
      title:       'Cross-Functional Own.It Alignment',
      description: 'Quarterly sync with cross-functional partners to align on shared priorities and reduce coordination friction contributing to workload pressure.',
      owner:       'Derek + Leads',
      timing:      'Quarterly from Q1 2027'
    }
  ]
};

// ─── BR Queries Pipeline ──────────────────────────────────────────────────────

var BR_QUERIES_SHEET_ID  = '19ioEbx2qjS74CIuvg95aS0_BzeLokXWkCL8bgEeBSzw';
var BR_QUERIES_TRACKER_URL = 'https://docs.google.com/spreadsheets/d/19ioEbx2qjS74CIuvg95aS0_BzeLokXWkCL8bgEeBSzw/edit';

function getDashboardData() {
  // Cache queries data for 5 minutes — isAdmin is always computed fresh (user-specific).
  var cache      = CacheService.getScriptCache();
  var queriesData = null;
  try {
    var hit = cache.get('br_queries_v1');
    if (hit) queriesData = JSON.parse(hit);
  } catch (e) {}

  if (!queriesData) {
    queriesData = _getQueriesStatus();
    try { cache.put('br_queries_v1', JSON.stringify(queriesData), 300); } catch (e) {}
  }

  return {
    pso:     null,
    cbr:     null,
    queries: queriesData,
    isAdmin: _isAdminUser()
  };
}

function _getQueriesStatus() {
  try {
    var ss    = SpreadsheetApp.openById(BR_QUERIES_SHEET_ID);
    var sheet = ss.getSheetByName('CONFIG');
    if (!sheet) return { error: 'CONFIG tab not found in BR Queries sheet' };

    var cfg             = _brQueriesConfig(sheet);
    var currentPeriod   = cfg['Current Period']        || '';
    var pipelineStatus  = cfg['Pipeline Status']       || 'PENDING';
    var preRunSent      = cfg['Pre-Run Reminder Sent'] || '';
    var queriesComplete = cfg['Queries Complete']      || '';
    var postRunChecked  = cfg['Post-Run Checked']      || '';
    var gocoMonth       = cfg['GoCo BQ Max Month']     || '';
    var cbsMonth        = cfg['CBS Max Month']         || '';
    var pwnMonth        = cfg['PWN Max Month']         || '';
    var wlnMonth        = cfg['WLN Max Month']         || '';
    var masterMonth     = cfg['Master Table Max Month']|| '';

    var stage = 0;
    if (preRunSent)      stage = 1;
    if (queriesComplete) stage = 2;
    if (postRunChecked)  stage = 3;

    var exp = currentPeriod;
    return {
      currentPeriod:   currentPeriod,
      pipelineStatus:  pipelineStatus,
      stage:           stage,
      totalStages:     4,
      preRunSent:      preRunSent,
      queriesComplete: queriesComplete,
      postRunChecked:  postRunChecked,
      tables: [
        { name: 'GoCo BQ',     bqId: 'bq_goco_customer_rgu_rev',               maxMonth: gocoMonth,   pass: !!gocoMonth   && gocoMonth   === exp },
        { name: 'CBS',          bqId: 'adt_cbs_active_billed_customer_rgu_hist', maxMonth: cbsMonth,    pass: !!cbsMonth    && cbsMonth    === exp },
        { name: 'PWN',          bqId: 'gs_bq_pwn_br',                           maxMonth: pwnMonth,    pass: !!pwnMonth    && pwnMonth    === exp },
        { name: 'WLN',          bqId: 'op_14239_br_master_tbs',                 maxMonth: wlnMonth,    pass: !!wlnMonth    && wlnMonth    === exp },
        { name: 'Master Table', bqId: 'master_commercial_public_revenue',        maxMonth: masterMonth, pass: !!masterMonth && masterMonth === exp }
      ],
      trackerUrl: BR_QUERIES_TRACKER_URL
    };
  } catch (e) {
    return { error: String(e) };
  }
}

function _brQueriesConfig(sheet) {
  var config = {};
  var data   = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var key = String(data[i][0]).trim();
    if (!key) continue;
    var val = data[i][1];
    config[key] = val instanceof Date ? val.toISOString() : String(val).trim();
  }
  return config;
}

function _brQueriesUpdateConfig(updates) {
  var ss    = SpreadsheetApp.openById(BR_QUERIES_SHEET_ID);
  var sheet = ss.getSheetByName('CONFIG');
  if (!sheet) return;
  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    var key = String(data[i][0]).trim();
    if (key in updates) sheet.getRange(i + 1, 2).setValue(updates[key]);
  }
}

// Run once from the Apps Script editor when the CONFIG sheet has no rows.
function initBRConfigSheet() {
  var ss    = SpreadsheetApp.openById(BR_QUERIES_SHEET_ID);
  var sheet = ss.getSheetByName('CONFIG');
  if (!sheet) { Logger.log('ERROR: CONFIG tab not found'); return; }

  var keys = [
    'Current Period', 'Pipeline Status',
    'Pre-Run Reminder Sent', 'Queries Complete', 'Post-Run Checked',
    'GoCo BQ Max Month', 'CBS Max Month', 'PWN Max Month',
    'WLN Max Month', 'Master Table Max Month'
  ];

  var data     = sheet.getDataRange().getValues();
  var existing = {};
  for (var i = 1; i < data.length; i++) {
    var k = String(data[i][0]).trim();
    if (k) existing[k] = true;
  }

  if (!data.length || !String(data[0][0]).trim()) {
    sheet.getRange(1, 1).setValue('Key');
    sheet.getRange(1, 2).setValue('Value');
    sheet.getRange(1, 1, 1, 2).setFontWeight('bold');
  }

  var lastRow = sheet.getLastRow() || 1;
  keys.forEach(function(k) {
    if (!existing[k]) {
      lastRow++;
      sheet.getRange(lastRow, 1).setValue(k);
      if (k === 'Pipeline Status') sheet.getRange(lastRow, 2).setValue('PENDING');
    }
  });
  Logger.log('initBRConfigSheet done. Next: run scheduleMonthlyBRNotification() to set the current period.');
}


// ─── Manual controls (called from EPB Team Site frontend) ─────────────────────

function markReminderSent() {
  _brQueriesUpdateConfig({ 'Pre-Run Reminder Sent': new Date().toISOString() });
  return { success: true };
}

function markQueriesWorkflowDone() {
  _brQueriesUpdateConfig({ 'Queries Complete': new Date().toISOString() });
  return { success: true };
}

function runPostRunCheckNow() {
  try { _brQueriesPostRunCheck(); return { success: true }; }
  catch (e) { return { error: String(e) }; }
}


// ─── Monthly automation ────────────────────────────────────────────────────────

// Run once to install the 1st-of-month recurring trigger.
function setupBRQueriesTriggers() {
  _brQueriesDeleteTriggersFor('scheduleMonthlyBRNotification');
  ScriptApp.newTrigger('scheduleMonthlyBRNotification').timeBased().onMonthDay(1).atHour(6).create();
  Logger.log('Trigger created: scheduleMonthlyBRNotification fires on the 1st of each month at 6am.');
}

// Fires 1st of each month — sets Current Period, resets flags, schedules downstream triggers.
function scheduleMonthlyBRNotification() {
  var now     = new Date();
  var year    = now.getFullYear();
  var month   = now.getMonth() + 1;
  var cpMonth = month === 1 ? 12 : month - 1;
  var cpYear  = month === 1 ? year - 1 : year;
  var pad     = function(n) { return n < 10 ? '0' + n : String(n); };
  var currentPeriod = cpYear + '-' + pad(cpMonth);

  _brQueriesUpdateConfig({
    'Current Period':         currentPeriod,
    'Pipeline Status':        'PENDING',
    'Pre-Run Reminder Sent':  '',
    'Queries Complete':       '',
    'Post-Run Checked':       '',
    'GoCo BQ Max Month':      '',
    'CBS Max Month':          '',
    'PWN Max Month':          '',
    'WLN Max Month':          '',
    'Master Table Max Month': ''
  });

  var fourth       = new Date(year, month - 1, 4);
  var reminderDate = _brQueriesNBDsBefore(fourth, 2);
  reminderDate.setHours(8, 0, 0, 0);
  _brQueriesDeleteTriggersFor('preRunBRReminder');
  ScriptApp.newTrigger('preRunBRReminder').timeBased().at(reminderDate).create();

  var checkDate = new Date(year, month - 1, 13, 9, 0, 0, 0);
  _brQueriesDeleteTriggersFor('_brQueriesPostRunCheck');
  ScriptApp.newTrigger('_brQueriesPostRunCheck').timeBased().at(checkDate).create();

  Logger.log('BR period=' + currentPeriod +
    ' reminder=' + reminderDate.toDateString() +
    ' check='    + checkDate.toDateString());
}

function preRunBRReminder() {
  var _day = new Date().getDay();
  if (_day === 0 || _day === 6) return; // skip weekends

  var cfg    = _brQueriesConfig(SpreadsheetApp.openById(BR_QUERIES_SHEET_ID).getSheetByName('CONFIG'));
  var month  = _brQueriesFormatPeriod(cfg['Current Period']);
  var pwnUrl = PropertiesService.getScriptProperties().getProperty('PWN_SHEET_URL') ||
               'https://docs.google.com/spreadsheets/d/1Xy8iifq42EvKKNpRZ2KyQsoRuBChHtcuRHZPUmNZyTg';
  _brQueriesSendToChat(
    '📋 *Consolidated BR — ' + month + ' Data Reminder*\n\n' +
    'Scheduled queries run on the *4th at 09:00 ET*. ' +
    'Consolidation workflow runs on the *12th at 12:00 ET*.\n\n' +
    'Update before the 4th:\n' +
    '• *PWN* — ' + pwnUrl + '\n' +
    '• *GoCo* — automated from BQ, no update needed.\n' +
    '• *CBS* — automated from BQ, no update needed.\n' +
    '• *WLN* — `op_14239_br_master_tbs` must load by the *7th business day*.\n\n' +
    '_Post-run check fires automatically on the 13th._'
  );
  _brQueriesUpdateConfig({ 'Pre-Run Reminder Sent': new Date().toISOString() });
}

function _brQueriesPostRunCheck() {
  var _day = new Date().getDay();
  if (_day === 0 || _day === 6) return; // skip weekends

  var cfg    = _brQueriesConfig(SpreadsheetApp.openById(BR_QUERIES_SHEET_ID).getSheetByName('CONFIG'));
  var exp    = cfg['Current Period'];
  var month  = _brQueriesFormatPeriod(exp);
  var r      = _brQueriesCheckBQTables(exp);

  _brQueriesUpdateConfig({
    'GoCo BQ Max Month':      r.goco   || 'ERROR',
    'CBS Max Month':          r.cbs    || 'ERROR',
    'PWN Max Month':          r.pwn    || 'ERROR',
    'WLN Max Month':          r.wln    || 'ERROR',
    'Master Table Max Month': r.master || 'ERROR',
    'Post-Run Checked':       new Date().toISOString()
  });

  var allPass = r.goco === exp && r.cbs === exp &&
                r.pwn  === exp && r.wln === exp && r.master === exp;
  _brQueriesUpdateConfig({ 'Pipeline Status': allPass ? 'SUCCESS' : 'FAILED' });

  var icon = function(v) { return v === exp ? '✅' : '❌'; };
  var msg = allPass
    ? '✅ *Consolidated BR — ' + month + ' Pipeline Complete*\n\n' +
      'All tables updated to *' + _brQueriesFormatPeriod(exp) + '*:\n' +
      '• bq_goco_customer_rgu_rev: '               + r.goco   + ' ✅\n' +
      '• adt_cbs_active_billed_customer_rgu_hist: ' + r.cbs    + ' ✅\n' +
      '• gs_bq_pwn_br: '                           + r.pwn    + ' ✅\n' +
      '• op_14239_br_master_tbs (WLN): '           + r.wln    + ' ✅\n' +
      '• master_commercial_public_revenue: '        + r.master + ' ✅'
    : '🔴 *Consolidated BR — ' + month + ' Pipeline Issue*\n\n' +
      'Expected *' + _brQueriesFormatPeriod(exp) + '*. One or more tables stale:\n' +
      '• bq_goco_customer_rgu_rev: '               + (r.goco   || 'ERROR') + ' ' + icon(r.goco)   + '\n' +
      '• adt_cbs_active_billed_customer_rgu_hist: ' + (r.cbs    || 'ERROR') + ' ' + icon(r.cbs)    + '\n' +
      '• gs_bq_pwn_br: '                           + (r.pwn    || 'ERROR') + ' ' + icon(r.pwn)    + '\n' +
      '• op_14239_br_master_tbs (WLN): '           + (r.wln    || 'ERROR') + ' ' + icon(r.wln)    + '\n' +
      '• master_commercial_public_revenue: '        + (r.master || 'ERROR') + ' ' + icon(r.master);
  _brQueriesSendToChat(msg);
}

function _brQueriesCheckBQTables(expectedMonth) {
  var proj = PropertiesService.getScriptProperties().getProperty('BQ_PROJECT_ID') || 'bi-stg-tbs-cmrcl-pr-3233c3';
  var sql  = [
    "SELECT 'goco' AS tbl,",
    "  FORMAT_DATE('%Y-%m', PARSE_DATE('%Y%m', CAST(MAX(year * 100 + month) AS STRING))) AS max_month",
    "FROM `bi-srv-tbs-tbmbi-pr-fc0a62.bus_customer_profile.bq_goco_customer_rgu_rev`",
    "UNION ALL",
    "SELECT 'cbs',",
    "  FORMAT_DATE('%Y-%m', DATE_SUB(MAX(bi_update_dt), INTERVAL 1 DAY))",
    "FROM `bi-srv-tbs-tbmbi-pr-fc0a62.bus_customer_profile.adt_cbs_active_billed_customer_rgu_hist`",
    "WHERE EXTRACT(DAY FROM bi_update_dt) = 1",
    "UNION ALL",
    "SELECT 'pwn', FORMAT_DATE('%Y-%m', MAX(Month_ID))",
    "FROM `" + proj + ".mi_temp_landing.gs_bq_pwn_br`",
    "UNION ALL",
    "SELECT 'wln',",
    "  FORMAT_DATE('%Y-%m', PARSE_DATE('%Y%m', CAST(MAX(CAST(CCYYMM AS INT64)) AS STRING)))",
    "FROM `bi-srv-tbs-tbmbi-pr-fc0a62.bi_temp_landing.op_14239_br_master_tbs`",
    "UNION ALL",
    "SELECT 'master', FORMAT_DATE('%Y-%m', MAX(Billing_Date))",
    "FROM `" + proj + ".mi_temp_landing.master_commercial_public_revenue`"
  ].join(' ');

  try {
    var resp = BigQuery.Jobs.query({ query: sql, useLegacySql: false, timeoutMs: 30000 }, proj);
    var out  = { goco: null, cbs: null, pwn: null, wln: null, master: null };
    if (resp.rows) {
      resp.rows.forEach(function(row) {
        var k = row.f[0].v;
        if (k in out) out[k] = row.f[1].v;
      });
    }
    return out;
  } catch (e) {
    Logger.log('_brQueriesCheckBQTables error: ' + e);
    return { goco: null, cbs: null, pwn: null, wln: null, master: null };
  }
}

function _brQueriesSendToChat(text) {
  var url = PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL_AUTHY') ||
            PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL');
  if (!url) { Logger.log('No Chat webhook configured — BR notification skipped.'); return; }
  try {
    UrlFetchApp.fetch(url, {
      method: 'post', contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({ text: text })
    });
  } catch (e) { Logger.log('Chat webhook error: ' + e); }
}

function _brQueriesFormatPeriod(yyyyMm) {
  if (!yyyyMm) return '—';
  var p = String(yyyyMm).split('-');
  var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return (months[parseInt(p[1], 10) - 1] || p[1]) + ' ' + p[0];
}

function _brQueriesNBDsBefore(targetDate, n) {
  var year     = targetDate.getFullYear();
  var prevYear = targetDate.getMonth() === 0 ? year - 1 : year;
  var holidays = _brQueriesCanadianHolidays(year);
  if (prevYear !== year) holidays = holidays.concat(_brQueriesCanadianHolidays(prevYear));
  var count = 0, d = new Date(targetDate);
  d.setDate(d.getDate() - 1);
  while (count < n) {
    var dow = d.getDay();
    if (dow !== 0 && dow !== 6 && holidays.indexOf(_brQueriesDateStr(d)) === -1) {
      if (++count === n) return new Date(d);
    }
    d.setDate(d.getDate() - 1);
  }
  return new Date(d);
}

function _brQueriesCanadianHolidays(year) {
  var h = [];
  [[1,1],[7,1],[11,11],[12,25],[12,26]].forEach(function(md) {
    var dt = new Date(year, md[0] - 1, md[1]);
    h.push(_brQueriesDateStr(dt));
    var dow = dt.getDay();
    if (dow === 6)      h.push(_brQueriesDateStr(new Date(year, md[0] - 1, md[1] + 2)));
    else if (dow === 0) h.push(_brQueriesDateStr(new Date(year, md[0] - 1, md[1] + 1)));
  });
  var easter = _brQueriesEasterDate(year);
  var gf = new Date(easter); gf.setDate(gf.getDate() - 2); h.push(_brQueriesDateStr(gf));
  var em = new Date(easter); em.setDate(em.getDate() + 1); h.push(_brQueriesDateStr(em));
  var vic = new Date(year, 4, 24);
  while (vic.getDay() !== 1) vic.setDate(vic.getDate() - 1);
  h.push(_brQueriesDateStr(vic));
  h.push(_brQueriesDateStr(_brQueriesFirstWeekday(year, 9, 1)));
  var oct1 = _brQueriesFirstWeekday(year, 10, 1);
  var thx  = new Date(oct1); thx.setDate(thx.getDate() + 7); h.push(_brQueriesDateStr(thx));
  return h;
}

function _brQueriesEasterDate(year) {
  var a = year % 19, b = Math.floor(year / 100), c = year % 100;
  var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  var m = Math.floor((a + 11 * h + 22 * l) / 451);
  return new Date(year, Math.floor((h + l - 7 * m + 114) / 31) - 1,
                  ((h + l - 7 * m + 114) % 31) + 1);
}

function _brQueriesFirstWeekday(year, month, targetDow) {
  var d = new Date(year, month - 1, 1);
  while (d.getDay() !== targetDow) d.setDate(d.getDate() + 1);
  return d;
}

function _brQueriesDateStr(date) {
  var m = date.getMonth() + 1, dy = date.getDate();
  return date.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (dy < 10 ? '0' + dy : dy);
}

function _brQueriesDeleteTriggersFor(funcName) {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === funcName) ScriptApp.deleteTrigger(t);
  });
}


// ─── Security Awareness Training Webhook ─────────────────────────────────────
// sendDailySATNudge(): fires each morning via a time-based trigger and posts
// a rotating reminder to the Planny chat space until the Nov 24 deadline.
//
// Setup (run once from the Apps Script editor):
//   setupDailySATTrigger()

var _SAT_DEADLINE_UTC = new Date('2026-11-25T07:59:59Z'); // Nov 24 11:59 PM PST

var _SAT_NUDGES = [
  '🔐 Good morning, CPB! Your TELUS Security Awareness Training is due *Nov 24* — shorter than you think and 100% required. Go get it done!',
  '🛡️ Friendly reminder: Security Awareness Training isn\'t optional — but it IS short. Knock it out today before the Nov 24 deadline. Future-you will thank you.',
  '🎣 Fun fact: phishing attacks account for 90% of data breaches. Less fun fact: your SAT is still waiting for you. Due *Nov 24*. Go.',
  '🔒 Your laptop is locked. Your badge requires a PIN. Your Security Awareness Training... still not done? Fix that before *Nov 24*.',
  '🤖 This is an automated reminder that humans still need to do non-automated things. Like Security Awareness Training. Due *Nov 24*.',
  '📧 You got this far reading a chat message — you clearly have a few minutes. Use them on your Security Awareness Training. Deadline: *Nov 24*.',
  '🧠 Cybersecurity tip: the best defence is a trained team. The second best is not clicking sketchy links. Both start with your SAT. Due *Nov 24*.',
  '⏳ The Nov 24 SAT deadline is closer than it looks. Don\'t be the reason Derek sends a follow-up email. Complete your training today.',
  '🚨 Security Awareness Training status check: if you haven\'t done it, today\'s a great day. Deadline: *Monday, Nov 24*. Clock\'s ticking.',
  '🏁 Final stretch on Security Awareness Training! If you\'ve finished — legend. If not — *Nov 24* is the deadline. Right now is a great time.'
];

function _satTimeRemaining(now) {
  var diff = _SAT_DEADLINE_UTC - now;
  var days = Math.floor(diff / 86400000);
  var hrs  = Math.floor((diff % 86400000) / 3600000);
  if (days > 1) return days + ' days left.';
  if (days === 1) return '1 day left.';
  if (hrs > 1)  return hrs + ' hours left — go NOW!';
  return 'Last chance — do it NOW!';
}

function sendDailySATNudge() {
  var _day = new Date().getDay();
  if (_day === 0 || _day === 6) return; // skip weekends

  var now = new Date();
  if (now >= _SAT_DEADLINE_UTC) {
    Logger.log('sendDailySATNudge: past deadline — skipping.');
    return;
  }

  var props = PropertiesService.getScriptProperties();
  var url   = props.getProperty('CHAT_WEBHOOK_URL_PLANNY');
  if (!url) {
    Logger.log('sendDailySATNudge: no CHAT_WEBHOOK_URL_PLANNY — skipped.');
    return;
  }

  var isDeadlineDay = (now.getMonth() === 10 && now.getDate() === 24); // Nov 24
  var msg = isDeadlineDay
    ? '🏆 That\'s a wrap on Security Awareness Training! Huge thanks to everyone on the CPB S&P team for getting it done. You\'re the reason TELUS stays secure. See you at the team meeting on Wednesday! 🎉'
    : _SAT_NUDGES[Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000) % _SAT_NUDGES.length] + ' ' + _satTimeRemaining(now);

  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({ text: msg })
    });
    Logger.log('sendDailySATNudge: HTTP ' + resp.getResponseCode());
  } catch (e) {
    Logger.log('sendDailySATNudge error: ' + e);
  }
}

function setupDailySATTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'sendDailySATNudge') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sendDailySATNudge')
    .timeBased()
    .everyDays(1)
    .atHour(9)
    .create();
  Logger.log('setupDailySATTrigger: daily 9 AM PT trigger installed.');
}


// ─── Privacy Training Webhook ────────────────────────────────────────────────
// sendWeeklyPrivacyTrainingNudge(): fires every Friday via a time-based trigger
// and posts a rotating reminder to the Planny chat space until the Dec 14 deadline.
//
// Setup (run once from the Apps Script editor):
//   setupPrivacyTrainingTrigger()

var _PRIVACY_DEADLINE_UTC = new Date('2026-12-15T07:59:59Z'); // Dec 14 11:59 PM PST

var _PRIVACY_NUDGES = [
  '🔏 Happy Friday, CPB! A quick reminder that your TELUS Privacy Training is due *Dec 14*. It\'s short, it\'s required, and Friday is a great day to knock it out.',
  '📋 Friday check-in: Privacy Training deadline is *Dec 14*. If you haven\'t started yet — today\'s your day. Have a great weekend after!',
  '🛡️ Privacy matters — and so does the *Dec 14* deadline. A few minutes of Privacy Training now means one less thing on your plate next week.',
  '🔐 Friendly Friday nudge: your TELUS Privacy Training is waiting. Deadline is *Dec 14*. Get it done and enjoy your weekend with a clear conscience.',
  '📅 Two weeks, one training. Privacy Training is due *Dec 14* — use this Friday to get ahead of it before the holiday rush hits.'
];

function _privacyTimeRemaining(now) {
  var diff = _PRIVACY_DEADLINE_UTC - now;
  var days = Math.floor(diff / 86400000);
  if (days > 1) return '(' + days + ' days left)';
  if (days === 1) return '(tomorrow is the deadline!)';
  return '(due today!)';
}

function sendWeeklyPrivacyTrainingNudge() {
  var now = new Date();
  if (now >= _PRIVACY_DEADLINE_UTC) {
    Logger.log('sendWeeklyPrivacyTrainingNudge: past deadline — skipping.');
    return;
  }

  var props = PropertiesService.getScriptProperties();
  var url   = props.getProperty('CHAT_WEBHOOK_URL_PLANNY');
  if (!url) {
    Logger.log('sendWeeklyPrivacyTrainingNudge: no CHAT_WEBHOOK_URL_PLANNY — skipped.');
    return;
  }

  var isLastFriday = (now.getMonth() === 11 && now.getDate() === 11);
  var msg = isLastFriday
    ? '🚨 Last call — Privacy Training is due *this Sunday, Dec 14*. If you haven\'t completed it yet, now is the time. Don\'t let it carry into the holiday week!'
    : _PRIVACY_NUDGES[Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000) % _PRIVACY_NUDGES.length] + ' ' + _privacyTimeRemaining(now);

  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({ text: msg })
    });
    Logger.log('sendWeeklyPrivacyTrainingNudge: HTTP ' + resp.getResponseCode());
  } catch (e) {
    Logger.log('sendWeeklyPrivacyTrainingNudge error: ' + e);
  }
}

function setupPrivacyTrainingTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'sendWeeklyPrivacyTrainingNudge') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sendWeeklyPrivacyTrainingNudge')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.FRIDAY)
    .atHour(9)
    .create();
  Logger.log('setupPrivacyTrainingTrigger: weekly Friday 9 AM trigger installed.');
}


// ─── Service Anniversary Notifications ───────────────────────────────────────
// sendAnniversaryNudges(): runs daily at 8 AM PST. Checks if any team member's
// TELUS service anniversary is tomorrow; if so, posts a celebration message to
// the Planny chat space via CHAT_WEBHOOK_URL_PLANNY.
//
// Setup (run once): setupAnniversaryTrigger()

var _ANNIVERSARY_MEMBERS = [
  { name: 'Windy Wijaya',          month: 6,  day: 10, startYear: 2019 },
  { name: 'Sapna Datta',           month: 4,  day: 16, startYear: 2012 },
  { name: 'Jonathan Lum',          month: 1,  day: 29, startYear: 2024 },
  { name: 'Arleen Kyle Fernandez', month: 5,  day: 19, startYear: 2025 },
  { name: 'Malcolm Pilgrim',       month: 3,  day: 30, startYear: 2020 },
  { name: 'Simrit Singh',          month: 12, day: 10, startYear: 2020 },
  { name: 'Kevin Mao',             month: 7,  day: 13, startYear: 2026 },
  { name: 'Jonathan Hu',           month: 1,  day: 24, startYear: 2022 },
  { name: 'Kyle Sakaguchi',        month: 6,  day: 7,  startYear: 2021 },
  { name: 'Tyler Makhuza',         month: 4,  day: 11, startYear: 2022 },
  { name: 'Angie Panah',           month: 8,  day: 26, startYear: 2019 },
  { name: 'Cindy Ma',              month: 9,  day: 19, startYear: 2022 },
  { name: 'Kaitlyne MacPherson',   month: 10, day: 31, startYear: 2022 }
];

function _ordinal(n) {
  var s = ['th','st','nd','rd'];
  var v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function sendAnniversaryNudges() {
  var _day = new Date().getDay();
  if (_day === 0 || _day === 6) return; // skip weekends

  var props = PropertiesService.getScriptProperties();
  var url   = props.getProperty('CHAT_WEBHOOK_URL_PLANNY');
  if (!url) {
    Logger.log('sendAnniversaryNudges: no CHAT_WEBHOOK_URL_PLANNY — skipped.');
    return;
  }

  var tz       = 'America/Vancouver';
  var now      = new Date();
  var todayDow = parseInt(Utilities.formatDate(now, tz, 'u'), 10); // 1=Mon … 7=Sun

  // Send on the day of the anniversary (offset 0 = today).
  // On Fridays also cover Saturday (+1) and Sunday (+2) so weekend
  // anniversaries get announced on the last business day before.
  var offsets = [0];
  if (todayDow === 5) offsets = [0, 1, 2]; // Friday: also check Sat & Sun

  var monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  var sent = 0;
  offsets.forEach(function(offset) {
    var target     = new Date(now.getTime() + offset * 86400000);
    var tMonth     = parseInt(Utilities.formatDate(target, tz, 'M'),    10);
    var tDay       = parseInt(Utilities.formatDate(target, tz, 'd'),    10);
    var tYear      = parseInt(Utilities.formatDate(target, tz, 'yyyy'), 10);
    var isEarly    = offset > 0; // true only for weekend dates announced on Friday
    var targetDow  = parseInt(Utilities.formatDate(target, tz, 'u'),   10);

    _ANNIVERSARY_MEMBERS.forEach(function(m) {
      if (m.month !== tMonth || m.day !== tDay) return;
      var years = tYear - m.startYear;
      if (years < 1) return;

      var dateStr    = monthNames[tMonth - 1] + ' ' + tDay;
      var whenPhrase = isEarly ? 'this weekend (' + dateStr + ')' : 'today';
      var earlyNote  = '';
      if (isEarly) {
        var dayName = targetDow === 6 ? 'Saturday' : 'Sunday';
        earlyNote = '\n_(Sending this early — their anniversary falls on ' + dayName + ', ' + dateStr + ' and I didn\'t want the weekend to go by without a shoutout!)_';
      }

      var msg =
        'Good morning Team! 👋\n\n' +
        '🎉 *Anniversary Alert!*\n\n' +
        '@' + m.name + ' is celebrating their *' + _ordinal(years) + ' TELUS Work Anniversary* ' + whenPhrase + '!\n\n' +
        years + ' year' + (years !== 1 ? 's' : '') + ' — what an incredible milestone. Well done, ' +
        m.name.split(' ')[0] + '! 🙌' + earlyNote;

      try {
        var resp = UrlFetchApp.fetch(url, {
          method: 'post',
          contentType: 'application/json',
          muteHttpExceptions: true,
          payload: JSON.stringify({ text: msg })
        });
        Logger.log('sendAnniversaryNudges: sent for ' + m.name + ' (' + years + 'y' + (isEarly ? ', early' : '') + ') — HTTP ' + resp.getResponseCode());
        sent++;
      } catch (e) {
        Logger.log('sendAnniversaryNudges error for ' + m.name + ': ' + e);
      }
    });
  });

  if (sent === 0) Logger.log('sendAnniversaryNudges: no anniversaries to announce today.');
}

// Run once from the Apps Script editor to install the daily 8 AM PT trigger.
function setupAnniversaryTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'sendAnniversaryNudges') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sendAnniversaryNudges')
    .timeBased()
    .atHour(8)
    .everyDays(1)
    .inTimezone('America/Vancouver')
    .create();
  Logger.log('setupAnniversaryTrigger: daily 8 AM PT trigger installed for anniversary notifications.');
}


// ─── Weekly Team Note ─────────────────────────────────────────────────────────
// sendWeeklyTeamNote(): fires every Monday at 8 AM PT and posts a summary of
// team calendar events for the week (Mon–Sun) to the Planny chat space.
//
// Setup (run once from the Apps Script editor):
//   setupWeeklyTeamNoteTrigger()

var _WEEK_DAY_LABELS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// Rotating Canadian/seasonal fun facts, one array per month.
var _WEEKLY_FUN_FACTS = {
  1:  [
    '🍁 Fun fact: Canada has more lakes than the rest of the world combined — over 2 million of them!',
    '❄️ Canada\'s coldest recorded temperature was −63°C in Snag, Yukon (February 1947). Today feels tropical by comparison.',
    '🏒 Hockey was first played indoors in Montreal in 1875. Canada\'s greatest contribution to civilization? Debatable. Top 3 for sure.',
    '☕ January tip: the proper Canadian response to any temperature below −20°C is simply "not too bad."'
  ],
  2:  [
    '✊ February is *Black History Month* in Canada — celebrating the extraordinary contributions of Black Canadians throughout our history.',
    '🎅 Fun fact: Canada Post gave Santa his own postal code — H0H 0H0. It\'s a real, working address. He writes back every year.',
    '🏔️ Canada is the second-largest country in the world by area, covering nearly 10 million square kilometres.',
    '🦫 The beaver became Canada\'s official national animal in 1975. Excellent project managers — always building, never stopping.'
  ],
  3:  [
    '🌸 Spring is (theoretically) on the way. Somewhere under all that snow, the tulips are thinking about it.',
    '🫙 Canada produces about 71% of the world\'s pure maple syrup. Quebec alone accounts for most of it.',
    '♀️ Fun fact: Canada was the first country to adopt multiculturalism as an official policy, back in 1971.',
    '🌍 International Women\'s Day is March 8 — celebrating the people who make CPB and Canada extraordinary.'
  ],
  4:  [
    '🌱 *National Volunteer Week* is this month — some of Canada\'s most important work is done without a paycheque.',
    '🌎 *Earth Day* is April 22. Canada has 46 national parks protecting 328,198 km² of land. That\'s a lot of wilderness.',
    '🍁 Canada\'s national motto is *A Mari Usque ad Mare* — "From Sea to Sea." With three ocean coastlines, we really meant it.',
    '🐻 Canada is home to about 25,000 polar bears — roughly 60% of the world\'s entire population.'
  ],
  5:  [
    '💚 *Mental Health Week* is in May — a great reminder to check in on each other. CPB looks after its own.',
    '🌏 May is *Asian Heritage Month* — celebrating the history and contributions of Canadians of Asian descent.',
    '🌷 Every year Ottawa\'s Canadian Tulip Festival blooms with over a million tulips, honouring Canada\'s friendship with the Netherlands.',
    '🦅 *O Canada* was first performed in 1880 — but didn\'t become the official anthem until exactly 100 years later in 1980.'
  ],
  6:  [
    '🏳️‍🌈 *Pride Month* — Canada was the fourth country in the world to legalize same-sex marriage nationwide, in 2005.',
    '🪶 June is *National Indigenous History Month* — honouring the heritage and cultures of First Nations, Métis, and Inuit peoples.',
    '🌞 Canada has six time zones — including Newfoundland, which is offset by 30 minutes. Newfoundland does things its own way.',
    '☀️ Inuvik, NWT gets nearly 24 hours of sunlight around the summer solstice. Blackout curtains: essential.'
  ],
  7:  [
    '🎉 Canada turned ' + (new Date().getFullYear() - 1867) + ' on July 1st! Not bad for a country that invented insulin, the Canadarm, and poutine.',
    '🌊 Canada has the longest coastline in the world — over 202,000 km. That\'s long enough to circle the Earth more than five times.',
    '🏕️ July is peak camping season. From BC\'s rainforests to PEI\'s red-sand beaches — this country really has it all.',
    '🦌 Wood Buffalo National Park is home to the world\'s largest free-roaming bison herd — over 10,000 animals.'
  ],
  8:  [
    '☀️ Winnipeg gets more sunshine hours in summer than any other major Canadian city. Prairie summers are seriously underrated.',
    '🌾 Canada is one of the world\'s top 5 agricultural exporters. Harvest season is almost here. 🚜',
    '🏄 Tofino, BC is Canada\'s surfing capital. Yes, Canadians surf. In wetsuits. It\'s very Canadian.',
    '🫐 Canada produces about 40% of the world\'s wild blueberries. Nova Scotia harvests thousands of tonnes each summer.'
  ],
  9:  [
    '🍂 Autumn is arriving — arguably Canada\'s most beautiful season, especially when the maple leaves turn. 🍁',
    '👷 *Labour Day* has been a Canadian tradition since 1894. The first Labour Day parade was held in Toronto in 1872.',
    '🎒 Canada consistently ranks among the top countries in the world for post-secondary education attainment.',
    '🌲 Canada\'s boreal forest is the largest intact forest ecosystem on Earth — 552 million hectares.'
  ],
  10: [
    '🧡 *Mental Illness Awareness Week* is in early October — checking in on teammates is always on the agenda. 💚',
    '🦃 Canadian *Thanksgiving* is in October — we celebrate it earlier than our friends to the south because our harvest season wraps up sooner. 🍁',
    '🍎 Canada grows over 100 varieties of apples. Ontario alone produces about half of the country\'s apple crop each fall.',
    '🎃 Canada\'s most popular Halloween candy is Rockets (called Smarties in the US). We have strong opinions about candy. 🍬'
  ],
  11: [
    '🌺 *Remembrance Day* is November 11. We wear poppies and honour those who served. Lest we forget. 🇨🇦',
    '👨 *Movember* is here! Canada has a proud tradition of raising awareness for men\'s health. 🥸',
    '🏳️‍⚧️ *Trans Awareness Week* runs Nov 13–19. Canada has protected gender identity under the Human Rights Act since 2017.',
    '🍁 Canada has 10 provinces and 3 territories — each with its own distinct character and claim to being the best part of Canada.'
  ],
  12: [
    '❄️ December in Canada: discovering exactly how many layers a person can wear. The answer is always one more. 🧤',
    '🎄 Canada Post delivers mail to Santa at H0H 0H0, North Pole — and Santa writes back. Every year. 🎅',
    '🕯️ The holiday season is celebrated many ways across Canada\'s diverse communities — Christmas, Hanukkah, Kwanzaa, and beyond. 🌟',
    '🌨️ Canada holds the record for most snowfall in a single season at a weather station: 2,850 cm in Revelstoke, BC (1971–72).'
  ]
};

// Canadian observances keyed by "month-weekOfMonth". Returns a string or null.
var _CANADIAN_OBSERVANCES = {
  '2-1':  '✊ *Black History Month* begins! Celebrating the achievements and resilience of Black Canadians all February long.',
  '3-2':  '♀️ *International Women\'s Day* is this week (March 8) — celebrating the women who make CPB and Canada extraordinary.',
  '4-3':  '🤝 *National Volunteer Week* — recognizing Canadians who give their time to make communities stronger.',
  '4-4':  '🌍 *Earth Week* — Earth Day is April 22. A good week to appreciate Canada\'s incredible natural landscapes.',
  '5-1':  '💚 *Mental Health Week* — the Canadian Mental Health Association\'s annual reminder to check in on yourself and each other.',
  '6-3':  '🪶 *National Indigenous Peoples Day* is June 21 — honouring the living cultures of First Nations, Métis, and Inuit peoples.',
  '10-1': '🧡 *Mental Illness Awareness Week* — it\'s okay not to be okay. Check in on your teammates this week.',
  '11-2': '👨 *Movember* is underway — growing awareness (and moustaches) for men\'s health.',
  '11-3': '🏳️‍⚧️ *Trans Awareness Week* (Nov 13–19) — Canada stands for inclusion and dignity for all.'
};

function _getWeeklyOpener(now, tz) {
  var month  = parseInt(Utilities.formatDate(now, tz, 'M'), 10);
  var day    = parseInt(Utilities.formatDate(now, tz, 'd'), 10);
  var weekOM = Math.ceil(day / 7);
  var key    = month + '-' + weekOM;

  var body = _CANADIAN_OBSERVANCES[key] || (function() {
    var facts   = _WEEKLY_FUN_FACTS[month] || _WEEKLY_FUN_FACTS[1];
    var weekOfYr = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / (7 * 86400000));
    return facts[weekOfYr % facts.length];
  })();

  return 'Good morning, CPB! 👋\n\n' + body;
}

function sendWeeklyTeamNote() {
  var _day = new Date().getDay();
  if (_day === 0 || _day === 6) return; // skip weekends

  var props = PropertiesService.getScriptProperties();
  var url   = props.getProperty('CHAT_WEBHOOK_URL_PLANNY');
  if (!url) {
    Logger.log('sendWeeklyTeamNote: no CHAT_WEBHOOK_URL_PLANNY — skipped.');
    return;
  }

  var tz  = 'America/Vancouver';
  var now = new Date();

  // Compute Mon–Sun window for the current week
  var dow       = parseInt(Utilities.formatDate(now, tz, 'u'), 10); // 1=Mon…7=Sun
  var monday    = new Date(now.getTime() - (dow - 1) * 86400000);
  var sunday    = new Date(monday.getTime() + 6 * 86400000);
  var mondayStr = Utilities.formatDate(monday, tz, 'yyyy-MM-dd');
  var sundayStr = Utilities.formatDate(sunday, tz, 'yyyy-MM-dd');

  // Read Team Calendar sheet directly (bypasses cache for fresh data)
  var events = [];
  var sheetId = props.getProperty('TEAM_SHEET_ID') || props.getProperty('CALENDAR_EVENTS_SHEET_ID');
  if (sheetId) {
    try {
      var ss   = SpreadsheetApp.openById(sheetId);
      var tab  = ss.getSheetByName('Team Calendar') || ss.getSheets()[0];
      var rows = tab.getDataRange().getValues();
      if (rows.length > 1) {
        var headers = rows[0].map(function(h) { return String(h).trim().toLowerCase(); });
        var iDate  = headers.indexOf('date');
        var iTime  = headers.indexOf('time');
        var iTitle = headers.indexOf('title');
        for (var i = 1; i < rows.length; i++) {
          var row = rows[i];
          var raw = iDate >= 0 ? row[iDate] : '';
          if (!raw) continue;
          var d = raw instanceof Date ? raw : new Date(raw);
          if (isNaN(d.getTime())) continue;
          var dateStr = Utilities.formatDate(d, tz, 'yyyy-MM-dd');
          if (dateStr < mondayStr || dateStr > sundayStr) continue;
          var title = iTitle >= 0 ? String(row[iTitle]).trim() : '';
          if (!title) continue;
          var time = '';
          if (iTime >= 0 && row[iTime]) {
            var t = row[iTime];
            time = t instanceof Date ? Utilities.formatDate(t, tz, 'h:mm a') : String(t).trim();
          }
          events.push({ dateStr: dateStr, time: time, title: title });
        }
        events.sort(function(a, b) { return a.dateStr < b.dateStr ? -1 : a.dateStr > b.dateStr ? 1 : 0; });
      }
    } catch (ex) {
      Logger.log('sendWeeklyTeamNote sheet error: ' + ex);
    }
  }

  // Build message
  var lines = [_getWeeklyOpener(now, tz), '', '📅 *Here\'s what\'s on the team calendar this week:*', ''];

  if (events.length === 0) {
    lines.push('Nothing scheduled this week — enjoy the open space! 🧘');
  } else {
    events.forEach(function(ev) {
      var d   = new Date(ev.dateStr + 'T12:00:00');
      var dow = d.getDay(); // 0=Sun…6=Sat
      var label = _WEEK_DAY_LABELS[dow] + ' ' +
        Utilities.formatDate(new Date(ev.dateStr + 'T12:00:00'), tz, 'MMM d');
      var line = '*' + label + '* — ' + ev.title;
      if (ev.time) line += ' @ ' + ev.time;
      lines.push(line);
    });
    lines.push('');
    lines.push('If you\'d like to attend any of these sessions, reach out to Derek in advance so we can make room for you. 🙌');
  }

  var siteUrl = props.getProperty('TEAM_SITE_URL');
  if (siteUrl) {
    lines.push('');
    lines.push('📆 Full calendar: ' + siteUrl);
  }

  lines.push('');
  lines.push('Have a great week! 🚀');

  var msg = lines.join('\n');

  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({ text: msg })
    });
    Logger.log('sendWeeklyTeamNote: HTTP ' + resp.getResponseCode() + ' — ' + events.length + ' event(s) posted.');
  } catch (e) {
    Logger.log('sendWeeklyTeamNote error: ' + e);
  }
}

// Run once from the Apps Script editor to install the weekly Monday 8 AM PT trigger.
function setupDailyCalendarSyncTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'syncTeamCalendar') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('syncTeamCalendar')
    .timeBased()
    .everyDays(1)
    .atHour(7)
    .create();
  Logger.log('setupDailyCalendarSyncTrigger: daily 7 AM PT trigger installed.');
}

function setupWeeklyTeamNoteTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'sendWeeklyTeamNote') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sendWeeklyTeamNote')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(8)
    .inTimezone('America/Vancouver')
    .create();
  Logger.log('setupWeeklyTeamNoteTrigger: Monday 8 AM PT trigger installed.');
}


// ─── Admin: Access Control ────────────────────────────────────────────────────
// Checks whether the current user is in the EPB Hub admin list.
// Used by doGet to gate the admin panel in the Team Site UI.

var EPB_HUB_SHEET_ID = '1OJpOFEwV0YaT1rUoygxXqypv5OwdDcBZX_q-_29Grug';

function _isAdminUser() {
  try {
    var email = Session.getActiveUser().getEmail().toLowerCase().trim();
    if (!email) return false;
    var ss    = SpreadsheetApp.openById(EPB_HUB_SHEET_ID);
    var sheet = ss.getSheetByName('Admin - Access');
    if (!sheet || sheet.getLastRow() < 1) return false;
    var col = sheet.getRange(1, 1, sheet.getLastRow(), 1).getValues();
    return col.some(function(r) {
      return String(r[0]).toLowerCase().trim() === email;
    });
  } catch (e) {
    return false;
  }
}


// ─── Admin: Access Requests ───────────────────────────────────────────────────
// These functions support the access-request panel in the Team Site UI,
// which lets team members request access to EPB Hub dashboards.

// Maps EPB Hub dashboard display names to the "Admin - Access" column keys.
// Must match exactly the same map in epb-hub/server/Auth.gs.
var ACCESS_COLUMN_MAP = {
  'ACIA REVENUE & MARGIN':          'ACIA REVENUE',
  'WLN REVENUE DETAIL':             'WIRELINE REVENUE',
  'WLN DIRECT MARGIN DETAIL':       'WIRELINE MARGIN',
  'WLN NET KPIS':                   'WLN NET KPIS',
  'IOT DETAIL':                     'IOT DETAILS',
  'CORE WIRELESS DETAIL':           'WLS DETAILS',
  'EBITDA CONTRIBUTION':            'EBITDA',
  'EPB EXECUTIVE DASHBOARD':        'EPB ON A PAGE',
  'WLS NETWORK REVENUE':            'WLS DETAILS',
  'WLS P&L SUMMARY':                'WLS DETAILS',
  'PORTING PERFORMANCE':            'EPB ON A PAGE',
  'WLS EQUIPMENT MARGIN':           'WLS DETAILS',
  'WLS/WLN ACQUISITION & RENEWALS': 'WLS DETAILS',
  'EPB PIPELINE':                   'WLS DETAILS',
  'FLASH WEEKLY REPORT':            'FLASH',
  'FLASH NEWSLETTER':               'FLASH ADMIN',
  'EPB STRATCHECK':                 'STRATCHECK',
  'GOQ WLS DASHBOARD':              'GOQ',
  'WLS/WLN CMRG PIPELINE':          'CMRG',
  'CMRG PIPELINE':                  'CMRG',
  'CROSS-SELL PERFORMANCE':         'CROSS SELL',
  'BUDGET':                         'BUDGET'
};

function getPendingAccessRequests() {
  if (!_isAdminUser()) return { error: 'NOT_ADMIN' };
  try {
    var ss    = SpreadsheetApp.openById(EPB_HUB_SHEET_ID);
    var sheet = ss.getSheetByName('Access Requests');
    if (!sheet || sheet.getLastRow() < 2) return { requests: [] };

    var rows    = sheet.getRange(2, 1, sheet.getLastRow() - 1, 8).getValues();
    var pending = [];
    rows.forEach(function(r, i) {
      if (String(r[4]).toLowerCase() === 'pending') {
        var reqAt = r[3] ? new Date(r[3]).toLocaleString('en-CA', {
          month: 'short', day: 'numeric', year: 'numeric',
          hour: '2-digit', minute: '2-digit'
        }) : '';
        pending.push({
          rowIndex:     i + 2,
          email:        String(r[0]).trim(),
          dashboard:    String(r[1]).trim(),
          accessColumn: String(r[2]).trim(),
          requestedAt:  reqAt
        });
      }
    });
    return { requests: pending };
  } catch (e) {
    return { error: String(e) };
  }
}

function approveAccessRequest(rowIndex, email, accessColumn) {
  Logger.log('approveAccessRequest called: rowIndex=%s email=%s accessColumn=%s', rowIndex, email, accessColumn);
  if (!_isAdminUser()) { Logger.log('NOT_ADMIN'); return { error: 'NOT_ADMIN' }; }

  // Privilege escalation check — column must be a known value in ACCESS_COLUMN_MAP
  var validColumns = Object.keys(ACCESS_COLUMN_MAP).map(function(k) {
    return ACCESS_COLUMN_MAP[k];
  });
  Logger.log('validColumns: %s', JSON.stringify(validColumns));
  if (validColumns.indexOf(accessColumn) === -1) { Logger.log('INVALID_COLUMN: %s', accessColumn); return { error: 'INVALID_COLUMN: ' + accessColumn }; }

  try {
    var ss           = SpreadsheetApp.openById(EPB_HUB_SHEET_ID);
    var accessSheet  = ss.getSheetByName('Admin - Access');
    var reqSheet     = ss.getSheetByName('Access Requests');
    var approverEmail = Session.getActiveUser().getEmail();

    if (!accessSheet) return { error: 'Admin - Access tab not found' };
    if (!reqSheet)    return { error: 'Access Requests tab not found' };

    // Find column index for accessColumn in Admin - Access header row
    var lastCol = accessSheet.getLastColumn();
    var headers = accessSheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var colIdx  = -1;
    for (var h = 0; h < headers.length; h++) {
      if (String(headers[h]).trim().toUpperCase() === accessColumn.toUpperCase()) {
        colIdx = h;
        break;
      }
    }
    if (colIdx === -1) return { error: 'COLUMN_NOT_FOUND: ' + accessColumn };

    // Find existing row for this email or append after last row
    var lastRow   = accessSheet.getLastRow();
    var allEmails = lastRow > 1
      ? accessSheet.getRange(2, 1, lastRow - 1, 1).getValues()
      : [];
    var targetRow = -1;
    for (var e = 0; e < allEmails.length; e++) {
      if (String(allEmails[e][0]).toLowerCase().trim() === email.toLowerCase()) {
        targetRow = e + 2;
        break;
      }
    }
    if (targetRow === -1) targetRow = lastRow + 1;

    // Read display name from request row for webhook message
    var displayName = String(reqSheet.getRange(rowIndex, 2).getValue()).trim() || accessColumn;

    // Write email into admin access matrix
    accessSheet.getRange(targetRow, 1).setValue(email);
    accessSheet.getRange(targetRow, colIdx + 1).setValue(email);

    // Update request row: Status, Approved By, Approved At
    var now = new Date();
    reqSheet.getRange(rowIndex, 5).setValue('Approved');
    reqSheet.getRange(rowIndex, 6).setValue(approverEmail);
    reqSheet.getRange(rowIndex, 7).setValue(now);

    // Fire Google Chat webhook
    var webhookUrl = PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL_AUTHY');
    if (webhookUrl) {
      try {
        var approveResp = UrlFetchApp.fetch(webhookUrl, {
          method: 'post',
          contentType: 'application/json',
          muteHttpExceptions: true,
          payload: JSON.stringify({
            text: '✅ *EPB Hub Access Granted!*\n\n*User:* ' + email +
                  '\n*Dashboard:* ' + displayName +
                  '\n*Approved By:* ' + approverEmail +
                  '\n*Time:* ' + now.toLocaleString() +
                  '\n\n' + email + ' — please refresh EPB Hub to access your new dashboard.'
          })
        });
        Logger.log('Approve webhook: %s %s', approveResp.getResponseCode(), approveResp.getContentText());
      } catch (hookErr) {
        Logger.log('Approve webhook error: ' + hookErr);
      }
    } else {
      Logger.log('approveAccessRequest: Dashboard_Bot property not set — webhook skipped');
    }

    // Email requester
    try {
      GmailApp.sendEmail(
        email,
        'EPB Hub — Access Granted: ' + displayName,
        'Hi,\n\nYour access request for the ' + displayName + ' dashboard in EPB Hub has been approved.\n\n' +
        'You can now refresh EPB Hub and the dashboard will be available to you.\n\n' +
        'Approved by: ' + approverEmail + '\n\nEPB Hub Team'
      );
    } catch (mailErr) {
      Logger.log('sendEmail error: ' + mailErr.message);
    }

    return { success: true };
  } catch (e) {
    return { error: String(e) };
  }
}

function denyAccessRequest(rowIndex) {
  if (!_isAdminUser()) return { error: 'NOT_ADMIN' };
  try {
    var ss       = SpreadsheetApp.openById(EPB_HUB_SHEET_ID);
    var reqSheet = ss.getSheetByName('Access Requests');
    if (!reqSheet) return { error: 'Access Requests tab not found' };

    var rowData     = reqSheet.getRange(rowIndex, 1, 1, 3).getValues()[0];
    var email       = String(rowData[0]).trim();
    var displayName = String(rowData[1]).trim();
    var decliner    = Session.getActiveUser().getEmail();
    var now         = new Date();

    reqSheet.getRange(rowIndex, 5).setValue('Denied');
    reqSheet.getRange(rowIndex, 6).setValue(decliner);
    reqSheet.getRange(rowIndex, 7).setValue(now);

    // Fire Google Chat webhook
    var webhookUrl = PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL_AUTHY');
    if (webhookUrl) {
      try {
        var denyResp = UrlFetchApp.fetch(webhookUrl, {
          method: 'post',
          contentType: 'application/json',
          muteHttpExceptions: true,
          payload: JSON.stringify({
            text: '❌ *EPB Hub Access Request Declined*\n\n*User:* ' + email +
                  '\n*Dashboard:* ' + displayName +
                  '\n*Declined By:* ' + decliner +
                  '\n*Time:* ' + now.toLocaleString()
          })
        });
        Logger.log('Deny webhook: %s %s', denyResp.getResponseCode(), denyResp.getContentText());
      } catch (hookErr) {
        Logger.log('Deny webhook error: ' + hookErr);
      }
    } else {
      Logger.log('denyAccessRequest: Dashboard_Bot property not set — webhook skipped');
    }

    // Email requester
    try {
      GmailApp.sendEmail(
        email,
        'EPB Hub — Access Request Declined: ' + displayName,
        'Hi,\n\nYour access request for the ' + displayName + ' dashboard in EPB Hub has been declined.\n\n' +
        'If you believe this is an error, please reach out to your manager.\n\nEPB Hub Team'
      );
    } catch (mailErr) {
      Logger.log('sendEmail error: ' + mailErr.message);
    }

    return { success: true };
  } catch (e) {
    return { error: String(e) };
  }
}

function approveBulkAccessRequests(requestsJson) {
  if (!_isAdminUser()) return { error: 'NOT_ADMIN' };
  var requests;
  try { requests = JSON.parse(requestsJson); } catch (e) { return { error: 'INVALID_JSON' }; }
  if (!Array.isArray(requests) || requests.length === 0) return { error: 'EMPTY_LIST' };

  var validColumns = Object.keys(ACCESS_COLUMN_MAP).map(function (k) { return ACCESS_COLUMN_MAP[k]; });
  var ss           = SpreadsheetApp.openById(EPB_HUB_SHEET_ID);
  var accessSheet  = ss.getSheetByName('Admin - Access');
  var reqSheet     = ss.getSheetByName('Access Requests');
  if (!accessSheet) return { error: 'Admin - Access tab not found' };
  if (!reqSheet)    return { error: 'Access Requests tab not found' };

  var approverEmail = Session.getActiveUser().getEmail();
  var now           = new Date();
  var lastCol       = accessSheet.getLastColumn();
  var headers       = accessSheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var lastRow       = accessSheet.getLastRow();
  var allEmails     = lastRow > 1 ? accessSheet.getRange(2, 1, lastRow - 1, 1).getValues() : [];

  var results      = [];
  var summaryParts = [];

  requests.forEach(function (req) {
    var rowIndex     = req.rowIndex;
    var email        = req.email;
    var accessColumn = req.accessColumn;
    try {
      if (validColumns.indexOf(accessColumn) === -1) {
        results.push({ email: email, success: false, error: 'INVALID_COLUMN: ' + accessColumn });
        return;
      }
      var colIdx = -1;
      for (var h = 0; h < headers.length; h++) {
        if (String(headers[h]).trim().toUpperCase() === accessColumn.toUpperCase()) { colIdx = h; break; }
      }
      if (colIdx === -1) { results.push({ email: email, success: false, error: 'COLUMN_NOT_FOUND: ' + accessColumn }); return; }

      var targetRow = -1;
      for (var e = 0; e < allEmails.length; e++) {
        if (String(allEmails[e][0]).toLowerCase().trim() === email.toLowerCase()) { targetRow = e + 2; break; }
      }
      if (targetRow === -1) {
        lastRow++;
        targetRow = lastRow;
        allEmails.push([email]);
      }

      var displayName = String(reqSheet.getRange(rowIndex, 2).getValue()).trim() || accessColumn;
      accessSheet.getRange(targetRow, 1).setValue(email);
      accessSheet.getRange(targetRow, colIdx + 1).setValue(email);
      reqSheet.getRange(rowIndex, 5).setValue('Approved');
      reqSheet.getRange(rowIndex, 6).setValue(approverEmail);
      reqSheet.getRange(rowIndex, 7).setValue(now);

      try {
        GmailApp.sendEmail(
          email,
          'EPB Hub — Access Granted: ' + displayName,
          'Hi,\n\nYour access request for the ' + displayName + ' dashboard in EPB Hub has been approved.\n\n' +
          'You can now refresh EPB Hub and the dashboard will be available to you.\n\n' +
          'Approved by: ' + approverEmail + '\n\nEPB Hub Team'
        );
      } catch (mailErr) { Logger.log('sendEmail error: ' + mailErr.message); }

      summaryParts.push('• ' + email + ' → ' + displayName);
      results.push({ email: email, success: true });
    } catch (err) {
      results.push({ email: email, success: false, error: String(err) });
    }
  });

  if (summaryParts.length > 0) {
    var webhookUrl = PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL_AUTHY');
    if (webhookUrl) {
      try {
        UrlFetchApp.fetch(webhookUrl, {
          method: 'post', contentType: 'application/json', muteHttpExceptions: true,
          payload: JSON.stringify({
            text: '✅ *EPB Hub Bulk Access Granted (' + summaryParts.length + ')*\n\n' +
                  summaryParts.join('\n') +
                  '\n\n*Approved By:* ' + approverEmail + '\n*Time:* ' + now.toLocaleString()
          })
        });
      } catch (hookErr) { Logger.log('Bulk approve webhook error: ' + hookErr); }
    }
  }

  return { results: results };
}

function denyBulkAccessRequests(rowIndicesJson) {
  if (!_isAdminUser()) return { error: 'NOT_ADMIN' };
  var rowIndices;
  try { rowIndices = JSON.parse(rowIndicesJson); } catch (e) { return { error: 'INVALID_JSON' }; }
  if (!Array.isArray(rowIndices) || rowIndices.length === 0) return { error: 'EMPTY_LIST' };

  var ss       = SpreadsheetApp.openById(EPB_HUB_SHEET_ID);
  var reqSheet = ss.getSheetByName('Access Requests');
  if (!reqSheet) return { error: 'Access Requests tab not found' };

  var decliner     = Session.getActiveUser().getEmail();
  var now          = new Date();
  var results      = [];
  var summaryParts = [];

  rowIndices.forEach(function (rowIndex) {
    try {
      var rowData     = reqSheet.getRange(rowIndex, 1, 1, 3).getValues()[0];
      var email       = String(rowData[0]).trim();
      var displayName = String(rowData[1]).trim();
      reqSheet.getRange(rowIndex, 5).setValue('Denied');
      reqSheet.getRange(rowIndex, 6).setValue(decliner);
      reqSheet.getRange(rowIndex, 7).setValue(now);

      try {
        GmailApp.sendEmail(
          email,
          'EPB Hub — Access Request Declined: ' + displayName,
          'Hi,\n\nYour access request for the ' + displayName + ' dashboard in EPB Hub has been declined.\n\n' +
          'If you believe this is an error, please reach out to your manager.\n\nEPB Hub Team'
        );
      } catch (mailErr) { Logger.log('sendEmail error: ' + mailErr.message); }

      summaryParts.push('• ' + email + ' → ' + displayName);
      results.push({ rowIndex: rowIndex, email: email, success: true });
    } catch (err) {
      results.push({ rowIndex: rowIndex, success: false, error: String(err) });
    }
  });

  if (summaryParts.length > 0) {
    var webhookUrl = PropertiesService.getScriptProperties().getProperty('CHAT_WEBHOOK_URL_AUTHY');
    if (webhookUrl) {
      try {
        UrlFetchApp.fetch(webhookUrl, {
          method: 'post', contentType: 'application/json', muteHttpExceptions: true,
          payload: JSON.stringify({
            text: '❌ *EPB Hub Bulk Access Declined (' + summaryParts.length + ')*\n\n' +
                  summaryParts.join('\n') +
                  '\n\n*Declined By:* ' + decliner + '\n*Time:* ' + now.toLocaleString()
          })
        });
      } catch (hookErr) { Logger.log('Bulk deny webhook error: ' + hookErr); }
    }
  }

  return { results: results };
}


// ─── Advent Calendar — Daily Door Webhook ────────────────────────────────────
// sendAdventDoorCard(): fires daily at ~2 PM PT via a time-based trigger.
// Mirrors advent-webhook.yml exactly — same dates, teasers, card format.
// Webhook URL: set CHAT_WEBHOOK_URL_PLANNY in Script Properties (Project Settings → Script properties).
//
// Setup (run once from the Apps Script editor): setupAdventDoorTrigger()

var _ADVENT_SITE_URL = 'https://derekj82.github.io/CPB_TEAM_SITE/advent/';

var _ADVENT_DOORS = {
  1:  { emoji: '📈', teaser: 'A Sr. Strategy Manager who made dashboards look like art at the July team meeting.' },
  2:  { emoji: '🎰', teaser: 'A CPB team member won a major TV game show.' },
  3:  { emoji: '⭐', teaser: 'A cross-functional strategist who keeps complex initiatives on track — and has a famous dog.' },
  4:  { emoji: '🌟', teaser: 'A WLN standout who had one of the strongest individual years on the team — and two very photogenic pets.' },
  7:  { emoji: '💫', teaser: 'A multi-product strategist at the centre of the connection growth story — and owner of one cute furry friend.' },
  8:  { emoji: '📡', teaser: 'The leader of WLS Planning opens his door today — and brings a furry friend.' },
  9:  { emoji: '🧠', teaser: 'GOAT vacation: Antarctica. Pre-game meal: McDonald\'s. Walk-up song: Taylor Swift. Rookie year: 2026.' },
  10: { emoji: '📊', teaser: 'A travel planner at heart: Plitvice Lakes, Pocketful of Sunshine, and tacos with bubble tea.' },
  11: { emoji: '🌐', teaser: 'Someone who swam at the edge of Victoria Falls — then bungee jumped the same day. It\'s been spreadsheets and safe bets ever since.' },
  14: { emoji: '🔍', teaser: 'Perfect sense of direction in unfamiliar cities. Somehow gets lost in familiar ones.' },
  15: { emoji: '🚀', teaser: 'Grew up in a house surrounded by rice paddy farms. Knows a thing or two about watching something grow from almost nothing.' },
  16: { emoji: '💡', teaser: 'Constantly snacking. Has a cat with an official job title. Asked a question in November nobody\'s stopped thinking about.' },
  17: { emoji: '🌺', teaser: 'Her name means Dream. Her walk-up song is When Doves Cry. On this team since 2012.' },
  18: { emoji: '🎄', teaser: 'The final door. The last word. The full 14-word message is now complete. Open it.' }
};

function sendAdventDoorCard() {
  var now = new Date();

  // Time-of-day guard: only fire between 1 PM and 5 PM PT.
  // Apps Script triggers can misfire outside the intended window; this ensures
  // a stray early-morning execution (e.g. 4 AM PT) is harmless.
  var ptFormatter = Utilities.formatDate(now, 'America/Vancouver', 'H');
  var ptHour = parseInt(ptFormatter, 10);
  if (ptHour < 13 || ptHour >= 17) {
    Logger.log('sendAdventDoorCard: outside 1–5 PM PT window (PT hour=' + ptHour + ') — skipping.');
    return;
  }

  // Skip weekends (0=Sun, 6=Sat) — use PT date, not UTC
  var ptDow = parseInt(Utilities.formatDate(now, 'America/Vancouver', 'u'), 10); // 1=Mon … 7=Sun
  if (ptDow === 6 || ptDow === 7) {
    Logger.log('sendAdventDoorCard: weekend — skipping.');
    return;
  }

  // December only — use PT date
  var ptMonth = parseInt(Utilities.formatDate(now, 'America/Vancouver', 'M'), 10); // 1-based
  if (ptMonth !== 12) {
    Logger.log('sendAdventDoorCard: not December — skipping.');
    return;
  }

  // Use PT date throughout so the card always reflects the correct calendar day
  var day = parseInt(Utilities.formatDate(now, 'America/Vancouver', 'd'), 10);
  var ptYear = parseInt(Utilities.formatDate(now, 'America/Vancouver', 'yyyy'), 10);
  var isFinale = (day === 21);

  if (!isFinale && (day < 1 || day > 18)) {
    Logger.log('sendAdventDoorCard: day ' + day + ' is not an advent door day — skipping.');
    return;
  }

  var props = PropertiesService.getScriptProperties();

  // Deduplication — skip if this date was already sent
  var todayKey = ptYear + '-' + ptMonth + '-' + day;
  if (props.getProperty('ADVENT_LAST_SENT_DAY') === todayKey) {
    Logger.log('sendAdventDoorCard: already sent for ' + todayKey + ' — skipping.');
    return;
  }

  var url = props.getProperty('CHAT_WEBHOOK_URL_PLANNY');
  if (!url) {
    Logger.log('sendAdventDoorCard: CHAT_WEBHOOK_URL_PLANNY not set in Script Properties — skipped.');
    return;
  }

  if (isFinale) {
    _adventPostFinaleCard(url);
    props.setProperty('ADVENT_LAST_SENT_DAY', todayKey);
    return;
  }

  var door = _ADVENT_DOORS[day];
  if (!door) {
    Logger.log('sendAdventDoorCard: no door config for day ' + day + ' — skipping.');
    return;
  }

  var suffix = _adventOrdinalSuffix(day);
  var deepLink = _ADVENT_SITE_URL + '?day=' + day;

  var widgets = [];
  if (day === 1) {
    widgets.push({ textParagraph: { text: '🎄 <b>The CPB Team Advent Calendar is here!</b> Each weekday through Dec 18, a new door opens — spotlighting one of your teammates and a daily trivia question. Get it right for your chance to earn Bravo points. 14 doors. 14 people. One mystery message. Let\'s kick off the season! 🎁' } });
  }
  widgets.push({ textParagraph: { text: '<b>' + door.teaser + '</b>' } });
  widgets.push({ textParagraph: { text: 'Open the door to find today\'s team spotlight, a quick trivia question (+10 pts!), and your mystery word.' } });
  widgets.push({
    buttonList: {
      buttons: [{
        text: 'OPEN DOOR #' + day + ' →',
        onClick: { openLink: { url: deepLink } },
        color: { red: 1.0, green: 0.843, blue: 0.0, alpha: 1.0 }
      }]
    }
  });

  var payload = {
    text: '<users/all>',
    cardsV2: [{
      cardId: 'advent-door-' + day,
      card: {
        header: {
          title: door.emoji + '  Door #' + day + ' Is Open — Dec ' + day + suffix,
          subtitle: 'CPB Team Advent Calendar 2026'
        },
        sections: [{ widgets: widgets }]
      }
    }]
  };

  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify(payload)
    });
    Logger.log('sendAdventDoorCard: Door #' + day + ' → HTTP ' + resp.getResponseCode());
    if (resp.getResponseCode() >= 200 && resp.getResponseCode() < 300) {
      props.setProperty('ADVENT_LAST_SENT_DAY', todayKey);
    }
  } catch (e) {
    Logger.log('sendAdventDoorCard error: ' + e);
  }
}

function _adventPostFinaleCard(url) {
  var payload = {
    text: '<users/all>',
    cardsV2: [{
      cardId: 'advent-finale-2026',
      card: {
        header: {
          title: '🎄 The Message Is Revealed — Dec 21',
          subtitle: 'CPB Team Advent Calendar 2026'
        },
        sections: [{
          widgets: [
            { textParagraph: { text: '<font color="#4ACA50"><b>Thank you to every brilliant person on this CPB team for an unforgettable year!</b></font>' } },
            { textParagraph: { text: 'Open the advent calendar to see the full scoreboard — and find out who guessed each word.' } },
            {
              buttonList: {
                buttons: [{
                  text: 'SEE THE FULL SCOREBOARD →',
                  onClick: { openLink: { url: _ADVENT_SITE_URL } },
                  color: { red: 0.29, green: 0.79, blue: 0.31, alpha: 1.0 }
                }]
              }
            }
          ]
        }]
      }
    }]
  };

  try {
    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify(payload)
    });
    Logger.log('_adventPostFinaleCard: HTTP ' + resp.getResponseCode());
  } catch (e) {
    Logger.log('_adventPostFinaleCard error: ' + e);
  }
}

function _adventOrdinalSuffix(n) {
  if (n >= 11 && n <= 13) return 'th';
  switch (n % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}

function setupAdventDoorTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'sendAdventDoorCard') ScriptApp.deleteTrigger(t);
  });
  // Fire at approximately 2:30 PM PT daily.
  // .inTimezone() anchors atHour() to Pacific Time regardless of the script's
  // project timezone setting, preventing the UTC-offset misfire seen on Dec 4.
  // .nearMinute(30) pins the execution near the half-hour mark so the
  // 24-hour interval rolls forward consistently from ~2:30 PM rather than
  // drifting to a random minute within the 2–3 PM window.
  ScriptApp.newTrigger('sendAdventDoorCard')
    .timeBased()
    .everyDays(1)
    .atHour(14)
    .nearMinute(30)
    .inTimezone('America/Vancouver')
    .create();

  // Stamp today (in PT) as already sent so the trigger skips today and starts tomorrow
  var now = new Date();
  var todayKey = Utilities.formatDate(now, 'America/Vancouver', 'yyyy-M-d');
  PropertiesService.getScriptProperties().setProperty('ADVENT_LAST_SENT_DAY', todayKey);

  Logger.log('setupAdventDoorTrigger: daily 2:30 PM PT trigger installed. Today (' + todayKey + ') marked as sent — trigger starts tomorrow.');
}

// ─── Mentorship Intake ────────────────────────────────────────────────────────

function submitMentorshipSurvey(formDataJson) {
  try {
    var data    = JSON.parse(formDataJson);
    var props   = PropertiesService.getScriptProperties();
    var sheetId = props.getProperty('TEAM_SHEET_ID');
    if (!sheetId) return { error: 'TEAM_SHEET_ID not configured' };

    var ss  = SpreadsheetApp.openById(sheetId);
    var tab = ss.getSheetByName('Mentorship Intake');
    if (!tab) {
      tab = ss.insertSheet('Mentorship Intake');
      tab.appendRow(['Timestamp','Name','Email','Current Role','Functional Area','Manager',
                     'Role Choice','Office Location','Format Preference','Cadence',
                     'Career Goals','Topics to Learn','Topics to Share','Notes']);
      var hdr = tab.getRange('1:1');
      hdr.setBackground('#4b286d').setFontColor('#ffffff').setFontWeight('bold');
      tab.setFrozenRows(1);
      [1,3,11,12,13].forEach(function(c) { tab.setColumnWidth(c, c === 1 ? 180 : c === 3 ? 220 : 320); });
    }

    var email   = String(data.email || '').toLowerCase().trim();
    var allData = tab.getDataRange().getValues();
    var existingRow = -1;
    for (var i = 1; i < allData.length; i++) {
      if (String(allData[i][2] || '').toLowerCase().trim() === email) {
        existingRow = i + 1;
        break;
      }
    }

    var row = [
      new Date().toISOString(),
      String(data.name        || ''),
      String(data.email       || ''),
      String(data.currentRole || ''),
      String(data.area        || ''),
      String(data.manager     || ''),
      String(data.roleChoice  || ''),
      String(data.location    || ''),
      String(data.format      || ''),
      String(data.cadence     || ''),
      (data.goals        || []).join(', '),
      (data.topicsLearn  || []).join(', '),
      (data.topicsShare  || []).join(', '),
      String(data.notes || '')
    ];

    if (existingRow > 0) {
      tab.getRange(existingRow, 1, 1, row.length).setValues([row]);
      return { ok: true, updated: true };
    } else {
      tab.appendRow(row);
      return { ok: true, updated: false };
    }
  } catch (err) {
    return { error: err.toString() };
  }
}

function getMentorshipSummary() {
  if (!_isAdminUser()) return { error: 'NOT_ADMIN' };
  try {
    var props    = PropertiesService.getScriptProperties();
    var sheetId  = props.getProperty('TEAM_SHEET_ID');
    var sheetUrl = sheetId ? 'https://docs.google.com/spreadsheets/d/' + sheetId : '';
    if (!sheetId) return { error: 'TEAM_SHEET_ID not configured' };

    var ss  = SpreadsheetApp.openById(sheetId);
    var tab = ss.getSheetByName('Mentorship Intake');
    if (!tab || tab.getLastRow() < 2) {
      return { total: 0, byRole: { mentor: 0, mentee: 0, both: 0 }, entries: [], sheetUrl: sheetUrl };
    }

    var rows   = tab.getRange(2, 1, tab.getLastRow() - 1, 14).getValues();
    var byRole = { mentor: 0, mentee: 0, both: 0 };
    var entries = rows.map(function(r) {
      var roleChoice = String(r[6] || '').toLowerCase().trim();
      if      (roleChoice === 'mentor') byRole.mentor++;
      else if (roleChoice === 'mentee') byRole.mentee++;
      else if (roleChoice === 'both')   byRole.both++;
      return {
        timestamp:  r[0] ? new Date(r[0]).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) : '',
        name:       String(r[1] || ''),
        email:      String(r[2] || ''),
        roleChoice: String(r[6] || ''),
        location:   String(r[7] || ''),
        cadence:    String(r[9] || '')
      };
    });

    return { total: entries.length, byRole: byRole, entries: entries, sheetUrl: sheetUrl };
  } catch (err) {
    return { error: err.toString() };
  }
}

function createMentorshipGoogleForm() {
  var form = FormApp.create('MRO/CPB Cross-Level Mentorship — Intake Survey');
  form.setCollectEmail(true);
  form.setDescription('Sign up for the quarterly cross-level mentorship program. All sign-ups are used to create pairings each quarter.');

  form.addTextItem().setTitle('Full Name').setRequired(true);
  form.addTextItem().setTitle('Current Role / Title').setRequired(true);
  form.addListItem().setTitle('Functional Area / Sub-Team').setRequired(true)
    .setChoiceValues(['Strategy & Planning','Pricing & Proposals','Marketing',
                      'Contracting & Commercial Terms','Mobility / Partner Hub & NSI','Other']);
  form.addTextItem().setTitle('Current Reporting Line / Manager').setRequired(true);

  form.addPageBreakItem().setTitle('Role Selection');
  form.addMultipleChoiceItem().setTitle('I want to participate as…').setRequired(true)
    .setChoiceValues(['Mentor — I want to share experience, coach peers, and help others grow.',
                      'Mentee — I\'m looking for guidance, fresh perspective, and career development.',
                      'Both — I\'d like to mentor someone while also being paired with a mentor of my own.']);

  form.addPageBreakItem().setTitle('Location & Format');
  form.addListItem().setTitle('Primary Office Location').setRequired(true)
    .setChoiceValues(['Vancouver','Toronto','Montreal','Calgary','Ottawa','Edmonton','Other / Remote']);
  form.addMultipleChoiceItem().setTitle('Collaboration Format Preference').setRequired(true)
    .setChoiceValues(['Prefer in-city match','Open to virtual mentoring','No preference']);
  form.addMultipleChoiceItem().setTitle('Preferred Cadence').setRequired(true)
    .setChoiceValues(['Quarterly (program default)','Bi-monthly','Monthly']);

  form.addPageBreakItem().setTitle('Career Development Goals');
  form.addCheckboxItem().setTitle('Primary Career Objectives (select all that apply)')
    .setChoiceValues(['Understanding different functional areas across MRO & CPB',
                      'Building cross-domain skill sets',
                      'Developing leadership & people-management capabilities',
                      'Navigating IC career progression & growth paths',
                      'Expanding executive visibility & stakeholder influence',
                      'Strengthening cross-functional collaboration & decision-making']);
  form.addParagraphTextItem().setTitle('Career Focus Note (optional)')
    .setHelpText('What\'s one career question, transition, or goal you\'d love to explore over the next 2 quarters?');

  form.addPageBreakItem().setTitle('Domain-Specific Skill Sharing');
  form.addCheckboxItem().setTitle('Topics I Want to Learn (select all that apply)')
    .setChoiceValues(['Product building & go-to-market launches',
                      'Contract processes, MSA resets & commercial terms',
                      'Applying AI tools in daily workflows',
                      'Data capabilities, BI & self-serve analytics',
                      'Deal solutioning, pricing & margin discipline',
                      'Cross-functional alignment & post-sales operations']);
  form.addCheckboxItem().setTitle('Topics I Can Share / Teach (select all that apply)')
    .setChoiceValues(['Product building & go-to-market launches',
                      'Contract processes, MSA resets & commercial terms',
                      'Applying AI tools in daily workflows',
                      'Data capabilities, BI & self-serve analytics',
                      'Deal solutioning, pricing & margin discipline',
                      'Cross-functional alignment & post-sales operations']);
  form.addTextItem().setTitle('Additional Topics / Notes (optional)')
    .setHelpText('Any specific tools, workflows, or skills not listed above?');

  var responseSheet = SpreadsheetApp.create('MRO/CPB Mentorship Intake — Form Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, responseSheet.getId());
  var url = form.getPublishedUrl();
  Logger.log('Mentorship form created: ' + url);
  return url;
}

// ─── Accountability Matrix ─────────────────────────────────────────────────────

function getAccountabilityData() {
  var cache    = CacheService.getScriptCache();
  var cacheKey = 'acct_matrix_v1';
  try {
    var hit = cache.get(cacheKey);
    if (hit) return JSON.parse(hit);
  } catch (e) {}

  var props   = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('TEAM_SHEET_ID');
  if (!sheetId) return { records: [], error: 'TEAM_SHEET_ID not configured.' };

  try {
    var ss  = SpreadsheetApp.openById(sheetId);
    var tab = ss.getSheetByName('Accountability Matrix');
    if (!tab) return { records: [], error: '"Accountability Matrix" tab not found. Run seedAccountabilityMatrix() first.' };

    var rows = tab.getDataRange().getValues();
    if (rows.length < 2) return { records: [], error: null };

    var hdrs      = rows[0].map(function(h) { return String(h).trim().toLowerCase(); });
    var iName     = hdrs.indexOf('employee name');
    var iRole     = hdrs.indexOf('role');
    var iMgr      = hdrs.indexOf('reporting manager');
    var iPortfolio= hdrs.indexOf('portfolio');
    var iPrimary  = hdrs.indexOf('primary accountabilities');
    var iTasks    = hdrs.indexOf('key tasks/deliverables');
    var iKeywords = hdrs.indexOf('contact keywords');
    var iBackup   = hdrs.indexOf('backup/delegate');

    var records = [];
    for (var i = 1; i < rows.length; i++) {
      var r    = rows[i];
      var name = String(r[iName] || '').trim();
      if (!name) continue;
      records.push({
        name:      name,
        role:      String(r[iRole]      || '').trim(),
        manager:   String(r[iMgr]       || '').trim(),
        portfolio: String(r[iPortfolio] || '').trim(),
        primary:   String(r[iPrimary]   || '').trim(),
        tasks:     String(r[iTasks]     || '').trim(),
        keywords:  String(r[iKeywords]  || '').trim(),
        backup:    String(r[iBackup]    || '').trim()
      });
    }

    var result = { records: records, error: null };
    try { cache.put(cacheKey, JSON.stringify(result), 900); } catch (e) {}
    return result;

  } catch (err) {
    Logger.log('getAccountabilityData error: ' + err);
    return { records: [], error: String(err) };
  }
}

function seedAccountabilityMatrix() {
  var props   = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('TEAM_SHEET_ID');
  if (!sheetId) { Logger.log('seedAccountabilityMatrix: TEAM_SHEET_ID not set.'); return; }

  var ss  = SpreadsheetApp.openById(sheetId);
  var tab = ss.getSheetByName('Accountability Matrix');
  if (!tab) {
    tab = ss.insertSheet('Accountability Matrix');
    Logger.log('Created "Accountability Matrix" tab.');
  } else {
    tab.clearContents();
  }

  var H = ['Employee Name','Role','Reporting Manager','Portfolio',
           'Primary Accountabilities','Key Tasks/Deliverables',
           'Contact Keywords','Backup/Delegate'];

  var rows = [
    H,
    ['Derek Johnson','Director, CPB S&P','David Kelusky',
     'Corporate Strategy / Leadership','Overall S&P leadership, team direction, executive alignment',
     'Team strategy, budget, stakeholder alignment, escalations',
     'director, leadership, strategy, budget, escalation, executive',''],
    ['Kyle Sakaguchi','Sr. Strategy Manager','Derek Johnson',
     'Corporate Strategy / Leadership',
     'Compensation Planning (Sales Incentive Plan (SIP) & Incentive Planning Process (IPP)), Billed Revenue targeting',
     'Sales targets from a VP level by product, compensation review, renewal targets, billed revenue targets',
     'SIP, IPP, CAR, BR','Derek Johnson'],
    ['Malcolm Pilgrim','Manager, WLS Planning','Derek Johnson',
     'WLS (Wireless)','',
     '','WLS, Wireless',''],
    ['Jonathan Hu','Sr. Strategy Manager','Malcolm Pilgrim',
     'WLS (Wireless)','Revenue & KPI Forecasting for PUB WLS',
     'Revenue & KPI Forecasting/Triage, Month-end WLS results reporting, and daily WLS KPI tracking for PUB accounts as well as WLS Direct Margin management for Large RFP accounts',
     'Public, Wireless, Mobility, KPI, Internal, External, Network Revenue, PUB Large Direct Margin',
     'Malcolm Pilgrim'],
    ['Kevin Mao','Sr. Strategy Manager','Malcolm Pilgrim',
     'WLS (Wireless)','Equipment Margin and Contra Forecasting for CPB',
     'Equipment Margin and Contra Triage for ENT and PUB, CCA credit forecasting, ongoing support re: device and credit strategy',
     'Equipment Margin, EM, Contra, PIRAC, CCA',''],
    ['Simrit Singh','Sr. Product Manager','Malcolm Pilgrim',
     'WLS (Wireless)','Revenue & KPI Forecasting for ENT WLS',
     'Revenue & KPI forecasting/triage, month-end results reporting and daily WLS KPI tracking for Enterprise',
     'Enterprise, Wireless, Mobility, KPI, Network Revenue','Malcolm Pilgrim'],
    ['Tyler Makhuza','Manager, WLN Planning','Derek Johnson',
     'WLN (Wireline)','',
     '','WLN, Wireline',''],
    ['Cindy Ma','Sr. Market Intelligence Manager','Tyler Makhuza',
     'WLN (Wireline)','KPI Reporting and supporting data requests for external and internal stakeholders',
     '','KPI Reporting, Market Intelligence',''],
    ['Angie Panah','Sr. Strategy Manager','Tyler Makhuza',
     'WLN (Wireline)','',
     '','',''],
    ['Kaitlyne MacPherson','Sr. Strategy Manager','Tyler Makhuza',
     'WLN (Wireline)','GoCo Planning and RGU reporting for flash and other deliverables',
     '','GoCo, RGU, Flash',''],
    ['Windy Wijaya','Manager, IoT Planning','Derek Johnson',
     'IoT','',
     '','IoT, Internet of Things',''],
    ['Arleen Kyle Fernandez','Sr. Strategy Manager','Windy Wijaya',
     'IoT','Tracking the journey from the Sales Funnel through to Delivery and Revenue Recognition to ensure budget targets are met.',
     'Tracking sales pipeline health and conversion timelines; Monitoring delivery milestones to trigger revenue recognition; Managing the budget creation process and triage planning; Financial health checks to predict budget shortfalls or surpluses.',
     'Hospitality Wifi, Hospitality BTV, Intello Wifi, ESM, Fully Managed Services, CBS','Windy Wijaya'],
    ['Jonathan Lum','Sr. Strategy Manager','Windy Wijaya',
     'IoT','KPI, Revenue and Net Ops planning',
     'KPI/Financial triage and budget submission, weekly flash update, transfers, adhoc analysis (e.g. 3G)',
     'Fleet, CoreCDs, Worker Safety, Smart Transportation, Intelligent Spaces','Sapna Datta'],
    ['Sapna Datta','Sr. Strategy Manager','Windy Wijaya',
     'IoT','KPI, Revenue and Net Ops planning',
     'KPI/Financial triage and budget submission, weekly flash update, transfers, adhoc analysis (e.g. 3G)',
     'Connectivity, PWN, DAS','Jonathan Lum']
  ];

  tab.getRange(1, 1, rows.length, H.length).setValues(rows);

  var hdrRange = tab.getRange(1, 1, 1, H.length);
  hdrRange.setBackground('#4b286d').setFontColor('#ffffff').setFontWeight('bold');
  tab.setFrozenRows(1);
  for (var c = 1; c <= H.length; c++) { tab.autoResizeColumn(c); }

  // Clear the cache so the next page load reads the fresh data
  try { CacheService.getScriptCache().remove('acct_matrix_v1'); } catch (e) {}

  Logger.log('seedAccountabilityMatrix: wrote ' + (rows.length - 1) + ' records.');
}

/* ─────────────────────────────────────────────────────────────────────────────
   getAccountabilityKnowledge — matrix + live aliases + gap queries
   Cache key: acct_kb_v1, TTL 900 s
───────────────────────────────────────────────────────────────────────────── */
function getAccountabilityKnowledge() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get('acct_kb_v1');
  if (cached) {
    try { return JSON.parse(cached); } catch (e) {}
  }

  var result = { matrix: [], aliases: [], gaps: [] };

  // Matrix — reuse existing cached accountability data if available
  var matrixData = getAccountabilityData();
  result.matrix = matrixData.records || [];

  var props   = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('TEAM_SHEET_ID');

  if (sheetId) {
    try {
      var ss = SpreadsheetApp.openById(sheetId);

      // Aliases — Learned Aliases tab, Status = 'active' rows only
      var aliasTab = ss.getSheetByName('Learned Aliases');
      if (aliasTab) {
        var aliasData = aliasTab.getDataRange().getValues();
        // Headers: Phrase | Target Name | Confirmations | Status | Updated At
        for (var i = 1; i < aliasData.length; i++) {
          if (String(aliasData[i][3]).toLowerCase() === 'active') {
            result.aliases.push({
              phrase:        String(aliasData[i][0] || '').toLowerCase().trim(),
              targetName:    String(aliasData[i][1] || ''),
              confirmations: Number(aliasData[i][2]) || 1
            });
          }
        }
      }

      // Gaps — Chatbot Learning Log tab, Feedback = 'unanswered'
      var logTab = ss.getSheetByName('Chatbot Learning Log');
      if (logTab) {
        var logData = logTab.getDataRange().getValues();
        // Headers: Timestamp | User Email | Raw Query | Matched Owner | Match Score | Feedback
        var gapMap = {};
        for (var j = 1; j < logData.length; j++) {
          if (String(logData[j][5]).toLowerCase() === 'unanswered') {
            var qNorm = String(logData[j][2] || '').toLowerCase().trim();
            if (!qNorm) continue;
            if (!gapMap[qNorm]) {
              gapMap[qNorm] = { query: qNorm, count: 0, firstAsked: logData[j][0] };
            }
            gapMap[qNorm].count++;
          }
        }
        var gaps = Object.keys(gapMap).map(function (k) { return gapMap[k]; });
        gaps.sort(function (a, b) { return b.count - a.count; });
        result.gaps = gaps.slice(0, 10);
      }
    } catch (e) {
      Logger.log('getAccountabilityKnowledge error: ' + e);
    }
  }

  try { cache.put('acct_kb_v1', JSON.stringify(result), 900); } catch (e) {}
  return result;
}

/* ─────────────────────────────────────────────────────────────────────────────
   logChatbotInteraction — append to log tab; promote aliases on helpful/taught
   payload: { query, matchedOwner, score, feedback, phrase }
   feedback values: 'shown' | 'helpful' | 'wrong' | 'taught' | 'unanswered'
───────────────────────────────────────────────────────────────────────────── */
function logChatbotInteraction(payload) {
  payload = payload || {};
  try {
    var props   = PropertiesService.getScriptProperties();
    var sheetId = props.getProperty('TEAM_SHEET_ID');
    if (!sheetId) return { ok: false, error: 'NO_SHEET' };

    var ss    = SpreadsheetApp.openById(sheetId);
    var email = '';
    try { email = Session.getActiveUser().getEmail() || ''; } catch (e) {}

    // ── Chatbot Learning Log ──────────────────────────────────────────────
    var logTab = ss.getSheetByName('Chatbot Learning Log');
    if (!logTab) {
      logTab = ss.insertSheet('Chatbot Learning Log');
      var logHdrs = [['Timestamp','User Email','Raw Query','Matched Owner','Match Score','Feedback']];
      var logHdrRange = logTab.getRange(1, 1, 1, logHdrs[0].length);
      logHdrRange.setValues(logHdrs)
        .setBackground('#4b286d').setFontColor('#ffffff').setFontWeight('bold');
      logTab.setFrozenRows(1);
      logTab.setColumnWidths(1, logHdrs[0].length, 150);
    }
    logTab.appendRow([
      new Date(), email,
      payload.query || '', payload.matchedOwner || '',
      payload.score  || 0, payload.feedback     || ''
    ]);

    // ── Learned Aliases ───────────────────────────────────────────────────
    var aliasTab = ss.getSheetByName('Learned Aliases');
    if (!aliasTab) {
      aliasTab = ss.insertSheet('Learned Aliases');
      var aliasHdrs = [['Phrase','Target Name','Confirmations','Status','Updated At']];
      var aliasHdrRange = aliasTab.getRange(1, 1, 1, aliasHdrs[0].length);
      aliasHdrRange.setValues(aliasHdrs)
        .setBackground('#4b286d').setFontColor('#ffffff').setFontWeight('bold');
      aliasTab.setFrozenRows(1);
      aliasTab.setColumnWidths(1, aliasHdrs[0].length, 160);
    }

    var fb = String(payload.feedback || '').toLowerCase();
    if (fb === 'helpful' || fb === 'taught') {
      var phrase     = String(payload.phrase || payload.query || '').toLowerCase().trim();
      var targetName = String(payload.matchedOwner || '');
      if (phrase && targetName) {
        var aliasData = aliasTab.getDataRange().getValues();
        var found = false;
        for (var i = 1; i < aliasData.length; i++) {
          if (String(aliasData[i][0]).toLowerCase().trim() === phrase &&
              aliasData[i][1] === targetName) {
            aliasTab.getRange(i + 1, 3).setValue((Number(aliasData[i][2]) || 0) + 1);
            aliasTab.getRange(i + 1, 4).setValue('active');
            aliasTab.getRange(i + 1, 5).setValue(new Date());
            found = true;
            break;
          }
        }
        if (!found) {
          aliasTab.appendRow([phrase, targetName, 1, 'active', new Date()]);
        }
        try { CacheService.getScriptCache().remove('acct_kb_v1'); } catch (e) {}
      }
    }

    return { ok: true };
  } catch (e) {
    Logger.log('logChatbotInteraction error: ' + e);
    return { ok: false, error: String(e) };
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
   exportAccountabilityKbMarkdown — admin-only; returns full KB as Markdown
───────────────────────────────────────────────────────────────────────────── */
function exportAccountabilityKbMarkdown() {
  if (!_isAdminUser()) return { error: 'NOT_ADMIN' };

  var kb   = getAccountabilityKnowledge();
  var lines = [];

  lines.push('# CPB S&P Accountability Knowledge Base');
  lines.push('');
  lines.push('## 1. Usage Rules');
  lines.push('');
  lines.push('Scoring weight order (highest wins):');
  lines.push('- **Exact name match** → 12 pts per token');
  lines.push('- **Canonical keyword match** → 8 pts per token');
  lines.push('- **Learned alias full-phrase match** → +10 pts');
  lines.push('- **Primary accountability match** → 5 pts per token');
  lines.push('- **Portfolio match** → 4 pts per token');
  lines.push('- **Task/deliverable match** → 3 pts per token');
  lines.push('- **Role match** → 2 pts per token');
  lines.push('- **Learned alias partial match** → +4 pts');
  lines.push('');
  lines.push('Manager roll-up fallbacks: WLS → Malcolm Pilgrim · WLN → Tyler Makhuza · IoT → Windy Wijaya');
  lines.push('');
  lines.push('## 2. Team Ownership Directory');
  lines.push('');

  (kb.matrix || []).forEach(function (m) {
    lines.push('### ' + m.name);
    lines.push('- **Role:** '                     + (m.role      || '—'));
    lines.push('- **Manager:** '                  + (m.manager   || '—'));
    lines.push('- **Portfolio:** '                + (m.portfolio || '—'));
    lines.push('- **Primary Accountabilities:** ' + (m.primary   || '—'));
    lines.push('- **Key Tasks:** '                + (m.tasks     || '—'));
    lines.push('- **Canonical Keywords:** '       + (m.keywords  || '—'));
    lines.push('- **Backup/Delegate:** '          + (m.backup    || '—'));
    lines.push('');
  });

  lines.push('## 3. Learned Synonyms Table');
  lines.push('');
  lines.push('| User Phrase | Mapped Owner | Confirmations | Last Seen |');
  lines.push('|---|---|---|---|');
  (kb.aliases || []).forEach(function (a) {
    lines.push('| ' + a.phrase + ' | ' + a.targetName + ' | ' + (a.confirmations || '—') + ' | — |');
  });
  if (!(kb.aliases || []).length) lines.push('| *(no learned synonyms yet)* | — | — | — |');

  lines.push('');
  lines.push('## 4. Unanswered Queries Queue');
  lines.push('');
  lines.push('| Query Text | Ask Count | First Asked | Suggested Owner | Status |');
  lines.push('|---|---|---|---|---|');
  (kb.gaps || []).forEach(function (g) {
    var d = g.firstAsked ? new Date(g.firstAsked).toLocaleDateString() : '—';
    lines.push('| ' + g.query + ' | ' + g.count + ' | ' + d + ' | — | open |');
  });
  if (!(kb.gaps || []).length) lines.push('| *(no unanswered queries yet)* | — | — | — | — |');

  lines.push('');
  lines.push('*Exported: ' + new Date().toLocaleString() + '*');

  return { markdown: lines.join('\n') };
}

/* ─────────────────────────────────────────────────────────────────────────────
   seedLearnedAliases — one-time setup: pre-populate 19 known synonym rows
   Run once from the Apps Script editor; safe to re-run (skips existing rows)
───────────────────────────────────────────────────────────────────────────── */
function seedLearnedAliases() {
  var props   = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('TEAM_SHEET_ID');
  if (!sheetId) { Logger.log('seedLearnedAliases: no TEAM_SHEET_ID'); return; }

  var ss = SpreadsheetApp.openById(sheetId);
  var aliasTab = ss.getSheetByName('Learned Aliases');
  if (!aliasTab) {
    aliasTab = ss.insertSheet('Learned Aliases');
    var hdrs = [['Phrase','Target Name','Confirmations','Status','Updated At']];
    var hdrRange = aliasTab.getRange(1, 1, 1, hdrs[0].length);
    hdrRange.setValues(hdrs)
      .setBackground('#4b286d').setFontColor('#ffffff').setFontWeight('bold');
    aliasTab.setFrozenRows(1);
    aliasTab.setColumnWidths(1, hdrs[0].length, 160);
  }

  var seeds = [
    ['sales comp',            'Kyle Sakaguchi'],
    ['commissions',           'Kyle Sakaguchi'],
    ['incentives',            'Kyle Sakaguchi'],
    ['handset margin',        'Kevin Mao'],
    ['device credits',        'Kevin Mao'],
    ['pirac',                 'Kevin Mao'],
    ['public sector wireless','Jonathan Hu'],
    ['gov mobility',          'Jonathan Hu'],
    ['enterprise wireless',   'Simrit Singh'],
    ['goco',                  'Kaitlyne MacPherson'],
    ['rgu flash',             'Kaitlyne MacPherson'],
    ['hospitality',           'Arleen Kyle Fernandez'],
    ['intello',               'Arleen Kyle Fernandez'],
    ['multisuite',            'Arleen Kyle Fernandez'],
    ['3g shutdown',           'Jonathan Lum'],
    ['fleet',                 'Jonathan Lum'],
    ['private wireless',      'Sapna Datta'],
    ['pwn',                   'Sapna Datta'],
    ['das',                   'Sapna Datta']
  ];

  var now      = new Date();
  var existing = aliasTab.getDataRange().getValues();
  var seen     = {};
  for (var i = 1; i < existing.length; i++) {
    seen[String(existing[i][0]).toLowerCase().trim()] = true;
  }

  seeds.forEach(function (s) {
    if (!seen[s[0]]) aliasTab.appendRow([s[0], s[1], 1, 'active', now]);
  });

  try { CacheService.getScriptCache().remove('acct_kb_v1'); } catch (e) {}
  Logger.log('seedLearnedAliases: done');
}
