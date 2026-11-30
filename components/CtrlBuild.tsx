// @ts-nocheck
'use client';
/*
 * CTRL Build, the whole page: markup, state and the scroll-driven effects.
 * Ported from the design canvas. Styles live in app/globals.css.
 * The effect code drives the DOM directly (refs, classList, inline transforms) inside one
 * requestAnimationFrame loop, so it is deliberately not type-checked.
 */
import React from 'react';
import { Sfx } from './sound';

export default class CtrlBuild extends React.Component<any, any> {
  static defaultProps = { motion: 'full', stage: 'people' };
  [key: string]: any;
  constructor(props: any) {
    super(props);
    this.state = Object.assign({}, this.state || {}, {
      calm: false,
      sound: true,
      cur: false,
      sp: false,
      spTier: 'Not sure yet',
      spName: '',
      spCo: '',
      spMsg: '',
      spCopied: false,
      sysRM: false,
      menu: false,
      live: false,
      claimed: -1,
      prize: -1,
      memoN: 0,
      autoT: true,
      track: 0,
      tier: 0,
      q: '',
      cat: 'All',
      open: 'what',
      peek: 0,
    });
    var self = this;
    this.el = {};
    var s = function (k) {
      return function (el) {
        self.el[k] = el;
      };
    };
    [
      'Root',
      'HzFlood',
      'Foot',
      'Hz',
      'HzPin',
      'HzTrack',
      'MonName',
      'MonDesc',
      'Ts',
      'Clubs',
      'TierKeys',
      'Podium',
      'Hero',
      'Pile',
      'Desk',
      'Show',
      'Pin',
      'Clock',
      'Range',
      'Stage',
      'Strip',
      'Cta',
      'NavLogo',
      'HeroLogo',
      'FootLogo',
    ].forEach(function (k) {
      self['set' + k] = s(k.charAt(0).toLowerCase() + k.slice(1));
    });
    this.keyDefs = [
      ['Esc', 'l'],
      ['Tab', 's'],
      ['Shift', 'l'],
      ['Ctrl', 'a'],
      ['Z', 'l'],
      ['Enter', 'i'],
      ['git push', 's'],
      ['MVP', 'a'],
      ['Ask', 'l'],
      ['$', 's'],
      ['Pitch', 'i'],
      ['Q&A', 'l'],
      ['Demo', 'a'],
      ['Ship', 's'],
      ['', 'o1', '/logos/rceo.png', 'RCEO'],
      ['', 'o2', '/logos/rcig.png', 'RCIG'],
      ['', 'o3', '/logos/rcvc.png', 'RCVC'],
    ];
    this.keyEls = [];
    this.bodies = [];
    this.keyRefs = this.keyDefs.map(function (_, i) {
      return function (el) {
        self.keyEls[i] = el;
      };
    });
    this.keyDown = this.keyDefs.map(function (_, i) {
      return function (e) {
        self.onKeyPointerDown(i, e);
      };
    });
    this.keyTap = this.keyDefs.map(function (_, i) {
      return function (e) {
        self.onKeyTap(i, e);
      };
    });
    this.briefs = [
      { sector: 'Consumer', title: 'Price a subscription students will actually keep' },
      { sector: 'Work', title: 'Get a new hire useful in their first week' },
      { sector: 'Fintech', title: 'Cut sign-up drop-off for first-time investors' },
      { sector: 'Health', title: 'Turn clinic wait times into a better patient experience' },
    ];
    this.cardEls = [];
    this.cardRefs = this.briefs.map(function (_, i) {
      return function (el) {
        self.cardEls[i] = el;
      };
    });
    this.cardDown = this.briefs.map(function (_, i) {
      return function (e) {
        self.onCardDown(i, e);
      };
    });
    this.cardClaim = this.briefs.map(function (_, i) {
      return function () {
        self.claimCard(i);
      };
    });
    this.sched = [
      ['10:00', 'Opening bell', 0],
      ['12:30', 'Lunch and mentor rounds', 150],
      ['14:00', 'Pitch workshop', 240],
      ['16:00', 'Pencils down', 360],
      ['17:00', 'Demo Day', 420],
      ['19:15', 'Closing bell', 555],
      ['20:00', 'Lights out', 600],
    ];
    this.trackDefs = [
      ['Consumer and retail', 'Things people buy, browse, try on and return. Shops, brands, loyalty, the checkout line.'],
      ['Future of work', 'How people find jobs, learn on the job and get things done with the teams they have.'],
      ['Fintech and payments', 'Money in, money out, fewer headaches. Saving, spending, investing, getting paid.'],
      ['Social impact', 'Problems where the win is counted in people helped, and the model still has to hold up.'],
      ['Open track', 'Got an idea that fits nowhere else? This is the spacebar. Use it.'],
    ];
    this.tierDefs = [
      ['Title', '$10,000', 'Presented by you'],
      ['Gold', '$5,000', 'Your challenge, your judge'],
      ['Silver', '$2,500', 'Booth and resumes'],
      ['Community', '$1,000', 'Mentor seat'],
      ['In-kind', 'Any amount', "Let's talk"],
    ];
    this.faqDefs = [
      [
        'what',
        'Basics',
        'What is CTRL Build?',
        'A one-day commerce hackathon run by three Rotman Commerce student clubs: RCEO, RCIG and RCVC. Teams build a working prototype for a real company problem, then pitch it to investors.',
      ],
      ['cost', 'Basics', 'Does it cost anything?', 'No. It is free, and lunch and dinner are included.'],
      [
        'when',
        'Basics',
        'When and where is it?',
        'In Toronto, in February 2027, from 10:00 to 20:00. We will share the exact date and room when applications open.',
      ],
      [
        'who',
        'Applying',
        'Who can apply?',
        'University students. You do not need to be in commerce, and you do not need to have done a hackathon before.',
      ],
      ['open', 'Applying', 'When do applications open?', 'In January. Email ctrlbuildto@gmail.com and we will tell you the day they do.'],
      [
        'code',
        'Applying',
        'Do I need to know how to code?',
        'No code required. Judges care whether the idea works as a business, not how hard it was to build.',
      ],
      ['team', 'Applying', 'How big are teams?', '3 or 4 people. Somewhere between 150 and 200 students will be in the room.'],
      [
        'build',
        'The day',
        'What do we actually build?',
        'A working prototype for a real company problem, something people can click through, plus the pitch that goes with it. Pencils go down at 16:00 and Demo Day starts at 17:00.',
      ],
      ['night', 'The day', 'Is it overnight?', 'No. It starts at 10:00 and the lights go out at 20:00. Sleep in your own bed.'],
      [
        'spons',
        'Sponsors',
        'How can my company get involved?',
        'There are five tiers, from a mentor seat to presenting the whole event, plus in-kind support. Pick one in the sponsors section or email ctrlbuildto@gmail.com.',
      ],
    ];
    this.paths = [
      [
        [0, -8],
        [45, 18],
        [140, 18],
        [170, 56],
        [240, 56],
        [252, 40],
        [360, 40],
        [380, 30],
        [540, 30],
        [555, 46],
        [590, 46],
        [600, 106],
      ],
      [
        [0, -14],
        [52, 25],
        [140, 25],
        [172, 63],
        [240, 63],
        [255, 47],
        [360, 47],
        [382, 37],
        [540, 37],
        [555, 40],
        [590, 40],
        [600, 112],
      ],
      [
        [0, -20],
        [58, 32],
        [140, 32],
        [174, 70],
        [240, 70],
        [258, 54],
        [360, 54],
        [384, 62],
        [540, 62],
        [555, 54],
        [590, 54],
        [600, 118],
      ],
      [
        [0, -26],
        [64, 39],
        [140, 39],
        [176, 77],
        [240, 77],
        [260, 61],
        [360, 61],
        [386, 69],
        [540, 69],
        [555, 60],
        [590, 60],
        [600, 124],
      ],
      [
        [0, 112],
        [120, 112],
        [150, 86],
        [232, 86],
        [256, 112],
        [600, 112],
      ],
    ];
    this.prevX = [];
    this.prizeDefs = [
      ['2nd', 'Second place', 'h2', 0.15, 'Also January. Sorry.'],
      ['1st', 'First place', 'h1', 0.32, 'January. Worth the wait, promise.'],
      ['3rd', 'Third place', 'h3', 0, 'Yep, January too.'],
      ['Sponsor pick', 'Best sponsor solution', 'w', 0, 'For the team that cracks a partner brief. Details in January.'],
      ['Room vote', "People's choice", 'w', 0, 'Voted by the room on the day. Details in January.'],
    ];
    this.cats = ['All', 'Basics', 'Applying', 'The day', 'Sponsors'];
    this.manualP = 0.6;
    this.lastP = -1;
    this.raf = 0;
    this.frameN = 0;
    this.drag = null;
    this.cardDrag = null;
    this.lastMoved = 0;
    this.push = { x: 0, y: 0, t: 0 };
    this.stampN = 0;
    this.PH = [
      ['/events/8526.webp', 1.333, 'Launch Your Big Idea', 'A team pitching for $10,000 to a table of judges'],
      ['/events/3439.webp', 0.75, 'Venture Summit', 'The Venture Summit stage seen from the balcony, with a full audience'],
      ['/events/0058.webp', 1.333, 'Networking night', 'Students talking around a round table at a networking night'],
      ['/events/d2491.webp', 1.778, 'Case competition', 'A speaker at a podium addressing rows of students in business dress'],
      ['/events/8587.webp', 0.5625, 'Launch Your Big Idea', 'A team holding an oversized $10,000 Rotman Commerce cheque'],
      ['/events/0056.webp', 1.5, 'Panel night', 'Four panellists by the windows, with students listening at round tables'],
      ['/events/0053.webp', 0.75, 'Clubs fair', 'Two RCIG members at their booth, holding flyers and cookies'],
      ['/events/0060.webp', 1.5, 'Full house', 'Around a hundred students posing together in a bright hall'],
      ['/events/3450.webp', 0.75, 'Fireside chat', 'Two speakers on stage under a slide that reads Fireside Chat'],
      ['/events/0061.webp', 1.495, 'Networking night', 'Three students deep in conversation at a table'],
      ['/events/8608.webp', 0.75, 'Launch Your Big Idea', 'Everyone from Launch Your Big Idea posing in front of the LYBI screens'],
      ['/events/1518.webp', 1.333, 'Speaker night', 'A room of round tables facing a screen during a speaker session'],
      ['/events/d2503.webp', 1.778, 'Case competition', 'Students in suits working on laptops before they present'],
      ['/events/2002.webp', 0.75, 'Panel night', 'Five panellists facing the room, with a Panelists slide on the screen'],
      ['/events/0062.webp', 1.5, 'Networking night', 'Students talking over drinks at a round table'],
      ['/events/0057.webp', 1.333, 'RCIG team', 'About thirty RCIG members in black, posing on a chequered floor'],
      ['/events/3598.webp', 0.75, 'Panel night', 'A five-person panel in front of two screens, seen from the back of the room'],
      ['/events/0059.webp', 1.5, 'Speaker night', 'A full room of students at round tables during a talk'],
      ['/events/d2496.webp', 0.5625, 'Case competition', 'A speaker presenting the rules and guidelines to a seated room'],
      ['/events/0052.webp', 1.495, 'Networking night', 'Two students talking at a round table by the window'],
      ['/events/9429.webp', 0.75, 'Panel night', 'A panel under globe lights in a dark venue, with a seated audience'],
      ['/events/1525.webp', 1.333, 'Speaker night', 'Wide view of a packed room watching a presentation'],
      ['/events/4044.webp', 0.755, 'Panel night', 'A panel of five speakers under a screen that reads Panel'],
      ['/events/0055.webp', 1.333, 'Clubs fair', 'Students talking beside a Rotman Commerce Innovation Group banner'],
      ['/events/1533.webp', 0.75, 'Networking night', 'Students eating and talking at a round table'],
      ['/events/0054.webp', 1.495, 'Networking night', 'Two students talking at a networking event'],
    ];
    this.SP = [
      ['adidas', '/sponsors/adidas.png', 'https://www.adidas.ca/', 'RCEO', 1, 'Digit1'],
      ['Airbnb', '/sponsors/airbnb.png', 'https://www.airbnb.ca/', 'RCEO', 1, 'Digit2'],
      ['Avanade', '/sponsors/avanade.png', 'https://www.avanade.com/', 'RCEO', 1, 'Digit3'],
      ['BDC', '/sponsors/bdc.png', 'https://www.bdc.ca/', 'RCEO', 1, 'Digit4'],
      ['Finastra', '/sponsors/finastra.png', 'https://www.finastra.com/', 'RCEO', 1, 'Digit5'],
      ['Flybits', '/sponsors/flybits.png', 'https://www.flybits.com/', 'RCEO', 1, 'Digit6'],
      ["Hudson's Bay Company", '/sponsors/hbc.png', 'https://www.hbc.com/', 'RCEO', 1, 'Digit7'],
      ['Manulife', '/sponsors/manulife.png', 'https://www.manulife.ca/', 'RCEO', 1, 'Digit8'],
      ['Optimize Wealth Management', '/sponsors/optimize.png', 'https://www.optimize.ca/', 'RCEO', 1, 'Digit9'],
      ['Pearly', '/sponsors/pearly.png', '', 'RCEO', 1, 'Digit0'],
      ['P&G', '/sponsors/pg.png', 'https://www.pg.ca/', 'RCEO', 1, 'Minus'],
      ['Red Bull', '/sponsors/redbull.png', 'https://www.redbull.com/', 'RCEO', 1, 'Equal'],
      ['Google', '/sponsors/google.png', 'https://about.google/', 'RCVC and RCIG', 2, 'Backspace'],
      ['MaRS', '/sponsors/mars.png', 'https://www.marsdd.com/', 'RCEO and RCIG', 1.5, 'Tab'],
      ['Society Socks', '/sponsors/societysocks.png', 'https://www.societysocks.ca/', 'RCEO', 1, 'KeyQ'],
      ['T&T Supermarket', '/sponsors/tnt.png', 'https://www.tntsupermarket.com/', 'RCEO', 1, 'KeyW'],
      ['TELUS', '/sponsors/telus.png', 'https://www.telus.com/', 'RCEO', 1, 'KeyE'],
      ['Uber Eats', '/sponsors/ubereats.png', 'https://www.ubereats.com/', 'RCEO', 1, 'KeyR'],
      ['RCEO sponsor', '/sponsors/partner-1.png', '', 'RCEO', 1, 'KeyT'],
      ['RCEO sponsor', '/sponsors/partner-2.png', '', 'RCEO', 1, 'KeyY'],
      ['Forum Ventures', '/sponsors/forum-ventures.png', 'https://www.forumvc.com/', 'RCVC', 1, 'KeyU'],
      ['Relay Ventures', '/sponsors/relay-ventures.png', 'https://relayventures.com/', 'RCVC', 1, 'KeyI'],
      ['ArcTern Ventures', '/sponsors/arctern-ventures.png', 'https://www.arcternventures.com/', 'RCVC', 1, 'KeyO'],
      ['Inovia', '/sponsors/inovia.png', 'https://www.inovia.vc/', 'RCVC', 1, 'KeyP'],
      ['Two Small Fish Ventures', '/sponsors/two-small-fish.png', 'https://www.twosmallfish.vc/', 'RCVC', 1, 'BracketLeft'],
      ['KPMG', '/sponsors/kpmg.png', 'https://home.kpmg/ca/en/home.html', 'RCIG', 1.5, 'BracketRight'],
      ['Shopify', '/sponsors/shopify.png', 'https://www.shopify.com/', 'RCEO', 1.75, 'CapsLock'],
      ['White Star Capital', '/sponsors/white-star-capital.png', 'https://whitestarcapital.com/', 'RCVC', 1, 'KeyA'],
      ['Front Row Ventures', '/sponsors/front-row-ventures.png', 'https://www.frontrow.ventures/', 'RCVC', 1, 'KeyS'],
      ['Portage', '/sponsors/portage.png', 'https://www.portageinvest.com/', 'RCVC', 1, 'KeyD'],
      ['NEXT Canada', '/sponsors/next-canada.png', 'https://www.nextcanada.com/', 'RCVC', 1, 'KeyF'],
      ['BDO', '/sponsors/bdo.png', 'https://www.bdo.ca/en-ca/home/', 'RCIG', 1, 'KeyG'],
      ['CIBC', '/sponsors/cibc.png', 'https://www.cibc.com/en/about-cibc.html', 'RCIG', 1, 'KeyH'],
      ['IBM', '/sponsors/ibm.png', 'https://www.ibm.com/ca-en', 'RCIG', 1, 'KeyJ'],
      ['TD', '/sponsors/td.png', 'https://www.td.com/ca/en/about-td/', 'RCIG', 1, 'KeyK'],
      ['Think Dirty', '/sponsors/thinkdirty.png', 'https://www.thinkdirtyapp.com/', 'RCIG', 1, 'KeyL'],
      ['Market Gravity', '/sponsors/marketgravity.png', 'https://www.marketgravity.com/', 'RCIG', 1, 'Semicolon'],
      ['Microsoft', '/sponsors/microsoft.png', 'https://www.microsoft.com/', 'RCEO', 2.25, 'Enter'],
      ['Deloitte', '/sponsors/deloitte.png', 'https://www2.deloitte.com/ca/en.html', 'RCIG', 2.25, 'ShiftLeft'],
      ['VIA Rail', '/sponsors/viarail.png', 'https://corpo.viarail.ca/en', 'RCIG', 1, 'KeyZ'],
      ['Simplii Financial', '/sponsors/simplii.png', 'https://www.simplii.com/en/about-us.html', 'RCIG', 1, 'KeyX'],
      ['WWF', '/sponsors/wwf.png', 'https://wwf.ca/', 'RCIG', 1, 'KeyC'],
      ['Purpose Investments', '/sponsors/purpose.png', 'https://www.purposeinvest.com/', 'RCIG', 1, 'KeyV'],
      ['Banting & Best Centre', '/sponsors/ute.png', 'http://entrepreneurs.utoronto.ca/', 'RCIG', 1, 'KeyB'],
      ['TJX', '/sponsors/tjx.png', 'https://www.tjx.com/', 'RCIG', 1, 'KeyN'],
      ['ThoughtWire', '/sponsors/thoughtwire.png', 'https://www.thoughtwire.com/', 'RCIG', 1, 'KeyM'],
      ['Catalyst', '/sponsors/catalyst.png', 'https://www.catalyst.org/', 'RCIG', 1, 'Comma'],
      ['Goldstruck', '/sponsors/goldstruck.png', 'http://www.goldstruck.ca/', 'RCIG', 1, 'Period'],
      ['McKinsey & Company', '/sponsors/mckinsey.png', 'https://www.mckinsey.com/', 'RCIG', 2.75, 'ShiftRight'],
      ['Rotman School of Management', '/sponsors/rotman.png', 'https://www.rotman.utoronto.ca/', 'RCIG', 2.5, 'AltRight'],
    ];
    this.KBROWS = [
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
      [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37],
      [38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
      [49],
    ];
    this.spX = [];
    /* Built once: nothing here changes after the first render. */
    this.evView = (function (PH, SP, ROWS) {
      var ph = PH.map(function (e) {
        return { src: e[0], ar: e[1], tag: e[2], alt: e[3] };
      });
      var slices = [];
      for (var i = 0; i < 36; i++) slices.push('cs' + (i === 0 ? ' e0' : i === 35 ? ' e1' : ''));
      return {
        slices: slices,
        strips: [
          ph.filter(function (p, i) {
            return i % 2 === 0;
          }),
          ph.filter(function (p, i) {
            return i % 2 === 1;
          }),
        ],
        rows: ROWS.map(function (row) {
          return row.map(function (i) {
            var l = SP[i];
            return { i: i, name: l[0], src: l[1], u: l[4], cls: 'kk' + (l[4] > 1 ? ' big' : ''), code: l[5] };
          });
        }),
      };
    })(this.PH, this.SP, this.KBROWS);
    this.onTap = function (e) {
      self.tap(e);
    };
    this.sfx = null;
    this.ptr = { x: -1, y: -1 };
    this.typed = { x: 0, y: 0, px: -1, py: -1, t: 0, n: 0 };
    this.pileHot = 0;
    this.hitK = 0;
    this.hitW = 0;
    this.kc = false;
    this.kb = false;
    this.comboOn = false;
    this.onKey = function (e) {
      if (self.sfx) self.sfx.unlock();
      var k = e.key,
        isC = k === 'Control' || k === 'Meta',
        isB = (k === 'b' || k === 'B') && !e.altKey,
        field = self.inField(e.target);
      if (self.state.sp && k === 'Escape') {
        self.closeSponsor();
        return;
      }
      if (k === 'Escape' && self.kbEsc(e)) return;
      /* Ctrl (or Cmd on a Mac) and B each press their own key on screen. Together they fire. */
      if (!e.repeat && !field) {
        if (isC) self.kc = true;
        if (isB) self.kb = true;
        if (isC || isB) self.holdLogo();
      }
      var combo = (isB && (e.ctrlKey || e.metaKey)) || (isC && self.kb && !field);
      if (combo) {
        if (isB) e.preventDefault();
        if (!e.repeat && !self.comboOn) {
          self.comboOn = true;
          self.keyStamp(e);
          self.snd('keyDown', 1, 0.78);
          self.ctrlB();
        }
        return;
      }
      if (!field && !self.state.sp && self.kbType(e)) return;
      if (!field && !self.state.sp && self.trackKey(e)) return;
      if (e.repeat || field) return;
      /* A shortcut that belongs to the browser (copy, reload, new tab): stay out of its way. */
      if ((e.ctrlKey || e.metaKey) && !isC) return;
      if (!self.keyLabel(e)) return;
      self.keyStamp(e);
      self.snd('keyDown', 0.9, self.keyPitch(e));
    };
    this.onKeyUp = function (e) {
      if (e.key === 'Escape') self.kbEscUp();
      var k = e.key,
        isC = k === 'Control' || k === 'Meta';
      if (isC || k === 'b' || k === 'B') {
        if (isC) self.kc = false;
        /* A Mac never reports B coming up while Cmd is held, so letting go of Cmd releases both. */
        if (k === 'Meta' || !isC) self.kb = false;
        self.comboOn = false;
        self.holdLogo();
      }
      if (self.inField(e.target)) return;
      if (!self.keyLabel(e)) return;
      self.snd('keyUp', 0.9, self.keyPitch(e));
    };
    /* One sponsor form for every "sponsor" button on the page. It writes the email for them. */
    this.openSponsor = function (e) {
      self.spFrom = e && e.currentTarget;
      self.setState({ sp: true, spCopied: false });
    };
    this.openSponsorTier = function (e) {
      self.spFrom = e && e.currentTarget;
      self.setState({ sp: true, spCopied: false, spTier: self.tierDefs[self.state.tier][0] });
    };
    this.closeSponsor = function () {
      self.setState({ sp: false });
      var f = self.spFrom;
      self.spFrom = null;
      if (f && f.focus)
        try {
          f.focus({ preventScroll: true });
        } catch (err) {}
    };
    this.spBackdrop = function (e) {
      if (e.target === e.currentTarget) self.closeSponsor();
    };
    this.spSet = function (k) {
      return function (e) {
        var o = {};
        o[k] = e.target.value;
        self.setState(o);
      };
    };
    this.spCopy = function () {
      try {
        navigator.clipboard.writeText('ctrlbuildto@gmail.com').then(function () {
          self.setState({ spCopied: true });
        });
      } catch (err) {}
    };
    this.onLeave = function () {
      if (self.el.cur) self.el.cur.style.opacity = '0';
      self.ptr.x = -1;
    };
    this.onBlur = function () {
      self.kc = self.kb = self.comboOn = false;
      self.holdLogo();
    };
    this.onNavClick = function (e) {
      self.kbOutside(e);
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute('href').slice(1),
        r = self.el.root;
      if (!id || !r || !/^[\w-]+$/.test(id) || !r.querySelector('#' + id)) return;
      e.preventDefault();
      self.cbT = 0;
      self.jumpTo(id);
      try {
        window.history.replaceState(null, '', '#' + id);
      } catch (err) {}
    };
    this.onTapUp = function () {
      if (self.el.cur) self.el.cur.classList.remove('is-down');
      if (!self.tapDown) return;
      self.snd('keyUp', self.tapDown);
      self.tapDown = 0;
    };
    this.toggleSound = function () {
      var on = !self.state.sound;
      if (self.sfx) self.sfx.setOn(on);
      self.setState({ sound: on });
      if (on) self.snd('keyDown', 0.8);
    };
    this.pressGhosts = function () {
      if (self.isRM()) return;
      var r = self.el.root;
      if (!r) return;
      Array.prototype.forEach.call(r.querySelectorAll('.ghosts .ghost, .backdrop i'), function (gh, i) {
        setTimeout(function () {
          gh.classList.remove('ghost-down');
          void gh.offsetWidth;
          gh.classList.add('ghost-down');
          setTimeout(function () {
            gh.classList.remove('ghost-down');
          }, 440);
        }, i * 30);
      });
    };
    this.pressLogo = function () {
      self.ctrlB();
    };
    this.pressHome = function () {
      var el = self.el.navLogo;
      if (el) {
        el.classList.add('is-pressed');
        setTimeout(function () {
          el.classList.remove('is-pressed');
        }, 320);
      }
      self.pressGhosts();
      self.cbT = 0;
      self.jumpTo('top');
    };
    this.toTop = function () {
      self.jumpTo('top');
    };
    this.toggleMotion = function () {
      self.setState({ calm: !self.state.calm });
    };
    this.toggleMenu = function () {
      self.setState({ menu: !self.state.menu });
    };
    this.closeMenu = function () {
      self.setState({ menu: false });
    };
    this.setQ = function (e) {
      self.setState({ q: e.target.value });
    };
    this.lucky = function () {
      var ids = self.faqDefs
        .map(function (f) {
          return f[0];
        })
        .filter(function (id) {
          return id !== self.state.open;
        });
      self.setState({ cat: 'All', q: '', open: ids[Math.floor(Math.random() * ids.length)] });
      setTimeout(function () {
        var r = self.el.root,
          el = r ? r.querySelector('.qa.is-open') : null;
        if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: self.isRM() ? 'auto' : 'smooth' });
      }, 80);
    };
    this.peek = function () {
      self.setState({ peek: self.state.peek + 1 });
    };
    this.onScrub = function (e) {
      self.scrubTo(+e.target.value / 680);
    };
    this.pilePush = function (e) {
      self.onPilePush(e);
    };
    this.onWinMove = function (e) {
      self.winMove(e);
    };
    this.onWinUp = function (e) {
      self.winUp(e);
    };
    this.onResize = function () {
      self.resize();
      self.holdFaq();
    };
  }

  /* Keep the FAQ list as tall as the full, unfiltered list, so filtering never changes the
     section's height and nothing on screen shifts. */
  holdFaq() {
    var r = this.el.root,
      list = r ? r.querySelector('.qa-list') : null;
    if (!list) return;
    if (this.state.cat !== 'All' || (this.state.q || '').trim()) return;
    list.style.minHeight = '';
    list.style.minHeight = list.offsetHeight + 'px';
  }

  stageMode() {
    return this.props.stage === 'plain' ? 'plain' : 'people';
  }
  stageClass() {
    var v = this.stageMode();
    return v === 'plain' ? '' : 'has-people';
  }
  snd(name, a, b, gap) {
    if (this.sfx) this.sfx.play(name, a, b, gap);
  }
  /* True when the key press belongs to something the visitor is typing into. */
  inField(t) {
    if (!t || !t.closest) return false;
    if (t.isContentEditable) return true;
    return !!t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  }
  /* What to print on the keycap for a key press. Empty for keys with no sensible cap. */
  keyLabel(e) {
    var k = e.key,
      NAMES = {
        ' ': 'Space',
        Control: 'Ctrl',
        Escape: 'Esc',
        Backspace: 'Back',
        Delete: 'Del',
        CapsLock: 'Caps',
        ArrowUp: '\u2191',
        ArrowDown: '\u2193',
        ArrowLeft: '\u2190',
        ArrowRight: '\u2192',
        PageUp: 'PgUp',
        PageDown: 'PgDn',
        Insert: 'Ins',
        ContextMenu: 'Menu',
        AltGraph: 'AltGr',
      };
    if (!k || k === 'Unidentified' || k === 'Dead' || k === 'Process') return '';
    if (k === 'Meta' || k === 'OS') return /Mac|iPhone|iPad/.test(navigator.platform || '') ? 'Cmd' : 'Win';
    if (NAMES[k]) return NAMES[k];
    if (k.length === 1) return k.toUpperCase();
    return k.length <= 6 ? k : '';
  }
  /* Wide keys sound lower, the way a spacebar does. */
  keyPitch(e) {
    var k = e.key;
    if (k === ' ') return 0.72;
    if (k === 'Enter' || k === 'Shift' || k === 'Backspace' || k === 'Tab' || k === 'CapsLock') return 0.84;
    if (k === 'Control' || k === 'Alt' || k === 'Meta') return 0.9;
    return 1;
  }
  /* Puts the pressed key at the pointer. Typing a run of keys lays them out in a row. */
  keyStamp(e) {
    var label = this.keyLabel(e),
      root = this.el.root;
    if (!label || !root || this.isRM()) return;
    var pool = root.querySelectorAll('[data-kstamp]');
    if (!pool.length) return;
    var vw = document.documentElement.clientWidth,
      vh = window.innerHeight,
      ty = this.typed,
      now = performance.now(),
      px = this.ptr.x,
      py = this.ptr.y;
    if (px < 0 || px > vw || py < 0 || py > vh) {
      px = vw / 2;
      py = vh / 2;
    }
    var wide = label.length > 3 ? (label === 'Space' ? 196 : 112) : label.length > 1 ? 84 : 54,
      /* A run of keys lays out in a row only while its first key is still on screen (the pop lasts
         0.62s) and there is room. After that the next key starts again at the pointer. */
      cont = now - (ty.t0 || 0) < 600 && ty.px === px && ty.py === py && ty.x + wide <= vw - 12,
      x;
    if (cont) x = ty.x + wide / 2;
    else {
      ty.t0 = now;
      x = px;
    }
    var y = Math.min(vh - 44, py);
    x = Math.max(wide / 2 + 8, Math.min(vw - wide / 2 - 8, x));
    ty.x = x + wide / 2 + 8;
    ty.px = px;
    ty.py = py;
    ty.t = now;
    var el = pool[ty.n % pool.length];
    ty.n++;
    var rr = root.getBoundingClientRect(),
      under = document.elementFromPoint(x, Math.max(0, Math.min(vh - 1, y)));
    el.className = 'stamp' + (wide === 84 ? ' w2' : wide === 112 ? ' w3' : wide === 196 ? ' w5' : '');
    el.firstChild.textContent = label;
    void el.offsetWidth;
    el.style.left = x - rr.left + 'px';
    el.style.top = y - rr.top + 'px';
    el.classList.toggle('on-dark', !!(under && under.closest && under.closest('.dk, .cta, .foot')));
    el.classList.add('go');
  }
  tap(e) {
    if (this.sfx) this.sfx.unlock();
    if (this.el.cur) this.el.cur.classList.add('is-down');
    var root = this.el.root,
      t = e.target;
    if (!root || !t || !t.closest) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (t.closest('.pk')) {
      this.pileHot = performance.now();
      this.snd('tick', 0.8);
      return;
    }
    if (t.closest('.pile, .card, input, label, .stage')) return;
    var tsr0 = t.closest('.ts-row');
    this.tapDown = 0;
    if (tsr0) this.snd('tick', 1);
    else if (!t.closest('.snd')) {
      this.tapDown = t.closest('a, button') ? 0.55 : 0.9;
      this.snd('keyDown', this.tapDown, t.closest('a, button') ? 1.08 : 1);
    }
    if (this.isRM()) return;
    var fkh = t.closest('.fk');
    if (fkh && !fkh.classList.contains('gap')) {
      fkh.classList.add('hit');
      setTimeout(function () {
        fkh.classList.remove('hit');
      }, 160);
      return;
    }
    var tsr = t.closest('.ts-row');
    if (tsr) {
      tsr.classList.toggle('peek');
      return;
    }
    var gh = t.closest('.ghost');
    if (gh) {
      gh.classList.remove('ghost-down');
      void gh.offsetWidth;
      gh.classList.add('ghost-down');
      setTimeout(function () {
        gh.classList.remove('ghost-down');
      }, 440);
      return;
    }
    var hit = t.closest('a, button');
    if (hit) {
      hit.classList.remove('tapped');
      void hit.offsetWidth;
      hit.classList.add('tapped');
      setTimeout(function () {
        hit.classList.remove('tapped');
      }, 260);
      return;
    }
    var stamps = root.querySelectorAll('[data-stamp]');
    if (!stamps.length) return;
    var el = stamps[this.stampN % stamps.length];
    this.stampN++;
    var rr = root.getBoundingClientRect();
    el.classList.remove('go');
    void el.offsetWidth;
    el.style.left = e.clientX - rr.left + 'px';
    el.style.top = e.clientY - rr.top + 'px';
    el.classList.toggle('on-dark', !!t.closest('.dk, .cta'));
    el.classList.add('go');
  }
  typeTrack(dt, vh, v) {
    var nm = this.el.monName,
      ds = this.el.monDesc;
    if (!nm || !ds) return;
    var T = this.trackDefs[this.state.track],
      name = T[0].toLowerCase().replace(/ /g, '_'),
      desc = T[1];
    if (this.tyKey !== this.state.track) {
      this.tyKey = this.state.track;
      this.tyN = 0;
      this.tyD = 0;
    }
    if (this.isRM() || dt === null) {
      nm.textContent = name;
      ds.textContent = desc;
      return;
    }
    this.tyN = Math.min(name.length, this.tyN + dt * 34);
    if (this.tyN >= name.length) this.tyD = Math.min(desc.length, this.tyD + dt * 70);
    nm.textContent = name.slice(0, Math.floor(this.tyN));
    ds.textContent = desc.slice(0, Math.floor(this.tyD));
    var sec = this.el.monName.closest('section');
    if (this.state.autoT && sec) {
      var r = sec.getBoundingClientRect(),
        inView = r.top < v.top + vh * 0.7 && r.bottom > v.top + vh * 0.3;
      if (inView && this.tyD >= desc.length) {
        this.autoWait = (this.autoWait || 0) + dt;
        if (this.autoWait > 2.2) {
          this.autoWait = 0;
          this.setState({ track: (this.state.track + 1) % this.trackDefs.length });
        }
      }
    }
  }
  isRM(st, pr) {
    st = st || this.state;
    pr = pr || this.props;
    return !!(st.calm || st.sysRM || pr.motion === 'calm');
  }

  componentDidMount() {
    var self = this;
    this.mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.onMQ = function () {
      self.setState({ sysRM: !!(self.mq && self.mq.matches) });
    };
    if (this.mq) {
      if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMQ);
      else if (this.mq.addListener) this.mq.addListener(this.onMQ);
    }
    window.addEventListener('pointermove', this.onWinMove);
    window.addEventListener('pointerup', this.onWinUp);
    window.addEventListener('pointercancel', this.onWinUp);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKey);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    document.documentElement.addEventListener('pointerleave', this.onLeave);
    window.addEventListener('pointerup', this.onTapUp);
    this.sfx = new Sfx();
    /* The keys land before a visitor can have touched the page, and browsers only allow sound after a touch.
       Stay quiet for the first drop so it is the same on every load. */
    this.hitQuiet = performance.now() + 2600;
    this.watchPile();
    if (!this.sfx.on) this.setState({ sound: false });
    this.collect();
    this.setupDeal();
    this.applyShow(this.manualP);
    this.typeTrack(null);
    this.holdFaq();
    setTimeout(function () {
      self.holdFaq();
    }, 1200);
    this.setState({ sysRM: !!(this.mq && this.mq.matches) }, function () {
      self.syncMotion();
    });
  }

  componentDidUpdate(pp, ps) {
    this.collect();
    if (ps.cat !== this.state.cat || ps.q !== this.state.q || ps.open !== this.state.open) this.holdFaq();
    if (this.isRM(ps, pp) !== this.isRM()) this.syncMotion();
    if (this.isRM() && ps.track !== this.state.track) this.typeTrack(null);
    else if (pp.stage !== this.props.stage) this.applyShow(this.lastP < 0 ? this.manualP : this.lastP, true);
  }

  componentWillUnmount() {
    this.stopLoop();
    if (this.dealIO) {
      this.dealIO.disconnect();
      this.dealIO = null;
    }
    if (this.mq) {
      if (this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMQ);
      else if (this.mq.removeListener) this.mq.removeListener(this.onMQ);
    }
    window.removeEventListener('pointermove', this.onWinMove);
    window.removeEventListener('pointerup', this.onWinUp);
    window.removeEventListener('pointercancel', this.onWinUp);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKey);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    document.documentElement.removeEventListener('pointerleave', this.onLeave);
    window.removeEventListener('pointerup', this.onTapUp);
    if (this.sfx) this.sfx.close();
    if (this.pileRO) this.pileRO.disconnect();
    this.pileRO = null;
    this.sfx = null;
  }

  collect() {
    var r = this.el.root;
    if (!r) return;
    var q = function (sel) {
      return Array.prototype.slice.call(r.querySelectorAll(sel));
    };
    this.fxY = q('.hero [data-ry]');
    this.fxX = q('.hero [data-rx]');
    this.fxC = q('[data-cx]');
    this.pg = q('main > section').concat(q('.foot'));
    this.evSetup();
    this.bd = r.querySelector('.backdrop');
    this.bdk = q('.backdrop i');
    this.sps = q('[data-sp]');
    this.secEls = ['what', 'challenges', 'prizes', 'schedule', 'sponsors', 'clubs', 'faq'].map(function (id) {
      return r.querySelector('#' + id);
    });
    this.rows = q('.cc-row');
    this.scenes = q('[data-scene]');
    this.seats = q('.seat');
    this.schedRows = q('.sched-row');
    this.rise = q('[data-rise]');
    this.ckeys = q('[data-ck]');
    this.fks = q('[data-fk]');
    this.hzPanels = q('[data-hp]');
    this.hzDots = q('[data-hd]');
    this.hzRail = r.querySelector('[data-hrail]');
    this.tsRows = q('[data-tr]');
    this.tsStamp = r.querySelector('.ts-stamp');
    this.cops = q('[data-cop]');
    this.cres = r.querySelector('[data-cres]');
    this.cbg = q('[data-cbx]');
    this.ppl = q('.ppl');
    this.tube = r.querySelector('.tube');
    this.lo = {
      out: r.querySelector('.scene-out'),
      logo: r.querySelector('[data-lo="logo"]'),
      h: r.querySelector('[data-lo="h"]'),
      t: r.querySelector('[data-lo="t"]'),
      m: r.querySelector('[data-lo="m"]'),
    };
    this.sunEl = r.querySelector('[data-sun]');
    this.rail = r.querySelector('[data-rail]');
    this.track = r.querySelector('[data-strip]');
  }

  syncMotion() {
    var self = this;
    if (this.isRM()) {
      this.stopLoop();
      this.resetFx();
      if (this.state.live) this.setState({ live: false });
      this.applyShow(this.manualP, true);
      this.typeTrack(null);
    } else if (!this.state.live) {
      this.measureKeys();
      this.setState({ live: true }, function () {
        self.dropIn();
        self.lastP = -1;
        self.startLoop();
      });
    } else {
      this.startLoop();
    }
  }

  resetFx() {
    (this.fxY || []).concat(this.fxX || [], this.fxC || []).forEach(function (el) {
      el.style.transform = '';
    });
    (this.rows || []).forEach(function (row) {
      ['--t', '--s', '--o', '--i', '--b', '--u'].forEach(function (k) {
        row.style.removeProperty(k);
      });
      var lg = row.querySelector('.logo');
      if (lg) {
        lg.classList.remove('is-pressed');
        lg.classList.remove('hold-c');
      }
    });
    if (this.track) this.track.style.transform = '';
    (this.cardEls || []).forEach(function (c) {
      if (c) c.style.transform = '';
    });
    if (this.dealIO) {
      this.dealIO.disconnect();
      this.dealIO = null;
    }
    (this.dealCards || []).forEach(function (c) {
      c.style.opacity = '';
    });
    (this.rise || []).forEach(function (el) {
      el.style.transform = '';
    });
    this.flowOff();
    if (this.el.tierKeys) this.el.tierKeys.style.removeProperty('--t');
    (this.ckeys || []).concat(this.cops || [], this.cbg || []).forEach(function (el) {
      el.style.transform = '';
      el.style.opacity = '';
      el.classList.remove('is-pressed');
    });
    if (this.cres) {
      this.cres.style.transform = '';
      this.cres.style.opacity = '';
    }
    (this.tsRows || []).forEach(function (el) {
      el.style.removeProperty('--d');
    });
    (this.fks || []).forEach(function (el) {
      el.classList.remove('blank');
      el.classList.remove('hit');
    });
    if (this.el.hzTrack) this.el.hzTrack.style.transform = '';
    if (this.el.hzFlood) this.el.hzFlood.style.opacity = '';
    if (this.el.hzPin) this.el.hzPin.classList.remove('is-light');
    (this.hzPanels || []).forEach(function (el) {
      Array.prototype.forEach.call(el.querySelectorAll('.hz-logo, .hz-ghost, .post'), function (x) {
        x.style.transform = '';
        x.style.opacity = '';
      });
      Array.prototype.forEach.call(el.querySelectorAll('.hz-lt'), function (x) {
        x.style.transform = 'translateY(' + x.getAttribute('data-y') + 'px) rotate(' + x.getAttribute('data-r') + 'deg)';
      });
    });
    if (this.tsStamp) {
      this.tsStamp.style.removeProperty('--sc');
      this.tsStamp.style.removeProperty('--so');
    }
    (this.keyEls || []).forEach(function (k) {
      if (k) k.style.transform = '';
    });
  }

  /* ---------- keycap physics ---------- */
  colOf(el) {
    var c = el.classList;
    return c.contains('cta') ? [43, 95, 158] : c.contains('skyband') ? [140, 203, 239] : c.contains('dk') ? [14, 37, 64] : [238, 243, 248];
  }
  /* ---- sponsor keyboard ---- */
  evSetup() {
    var r = this.el.root,
      self = this;
    if (!r) return;
    var sec = r.querySelector('#events');
    if (!sec || sec.__ev) return;
    sec.__ev = 1;
    this.evSec = sec;
    var one = function (s) {
        return sec.querySelector(s);
      },
      all = function (s) {
        return Array.prototype.slice.call(sec.querySelectorAll(s));
      };
    var wrap = one('[data-kbw]');
    if (!wrap) return;
    var ev = 'monitor',
      REST = ev === 'desk' ? [34, -1, 0.7] : [28, 0, 1];
    var K = (this.kbd = {
      wrap: wrap,
      stage: one('[data-kbs]'),
      pop: one('[data-kbp]'),
      hint: one('[data-kbh]'),
      sel: null,
      cap: false,
      codes: {},
      escT: 0,
      outT: 0,
      boards: all('[data-kb]').map(function (el) {
        return { el: el, rx0: REST[0], rz0: REST[1], gain: REST[2], rx: REST[0], rz: REST[1], dip: 0, dv: 0 };
      }),
      fst: one('[data-fst]'),
      fsl: one('[data-fsl]'),
      fkeys: all('[data-fk]'),
      lkeys: all('[data-kb] .kk'),
    });
    all('[data-code]').forEach(function (k) {
      var c = k.getAttribute('data-code');
      if (c) K.codes[c] = k;
    });
    var alias = { Backslash: 'BracketRight', Quote: 'Semicolon', Slash: 'Period', ControlRight: 'AltRight', ContextMenu: 'AltRight' };
    Object.keys(alias).forEach(function (a) {
      if (K.codes[alias[a]]) K.codes[a] = K.codes[alias[a]];
    });
    wrap.addEventListener('pointerdown', function (e) {
      var k = e.target.closest('.kk');
      if (k && !k.classList.contains('kk-brand')) {
        self.snd('keyDown', 0.9, 1, 0);
        self.kbDip(k, 70);
      }
      if (e.target.closest('[data-kb]')) self.kbCap(true);
    });
    wrap.addEventListener('click', function (e) {
      var f = e.target.closest('[data-fk]'),
        k = e.target.closest('[data-kk]');
      if (f) {
        self.kbFilter(f.getAttribute('data-fk'));
        return;
      }
      if (e.target.closest('[data-kesc]')) {
        self.kbPress(null);
        self.kbEscHint();
        return;
      }
      if (k) self.kbPress(k);
      else if (e.target.closest('[data-kbx]')) {
        var was = K.sel;
        self.kbPress(null);
        if (was && was.focus) was.focus({ preventScroll: true });
      }
    });
    /* Once the pointer is on the board, typing belongs to it. */
    K.stage.addEventListener('pointerover', function (e) {
      if (!K.cap && e.target.closest('[data-kb]')) {
        self.kbCap(true);
        var a = document.activeElement;
        if ((!a || a === document.body) && r.focus) r.focus({ preventScroll: true });
      }
    });
    if (K.fst) this.kbFilter('');
    this.spTracks = all('[data-spt]');
    this.spTracks.forEach(function (t) {
      t.__curve = !!t.closest('[data-cmon]');
    });
    var cm = one('[data-cmon]');
    this.cmon = cm ? { el: cm, sl: all('[data-cs]'), st: one('[data-cst]'), chin: one('[data-cchin]'), w: 0 } : null;
    if (cm)
      Array.prototype.forEach.call(cm.querySelectorAll('img'), function (im) {
        im.loading = 'eager';
      });
    this.curveLayout();
  }
  /* Curved monitor geometry, in px. The screen is an arc of a circle seen from its centre side: about 46 degrees end to end,
   close to a 1000R super-ultrawide. Edges sit at z = 0 and the middle sits `sag` further back. */
  curveLayout() {
    var c = this.cmon;
    if (!c) return;
    var W = c.el.clientWidth;
    if (!W || W === c.w) return;
    c.w = W;
    c.flat = W < 700;
    if (c.flat) {
      c.st.style.width = '';
      c.st.style.marginLeft = '';
      return;
    }
    var tm = 0.4,
      R = W / (2 * Math.sin(tm)),
      arc = 2 * R * tm,
      n = c.sl.length,
      dt = (2 * tm) / n,
      w = 2 * R * Math.sin(dt / 2) + 0.8;
    c.R = R;
    c.arc = arc;
    c.tm = tm;
    c.ct = Math.cos(tm);
    c.sl.forEach(function (el, i) {
      var th = -tm + dt * (i + 0.5);
      el.style.width = w.toFixed(2) + 'px';
      el.style.marginLeft = (-w / 2).toFixed(2) + 'px';
      el.style.transform =
        'translate3d(' +
        (R * Math.sin(th)).toFixed(2) +
        'px,0,' +
        (R * (c.ct - Math.cos(th))).toFixed(2) +
        'px) rotateY(' +
        ((-th * 180) / Math.PI).toFixed(3) +
        'deg)';
    });
    c.st.style.width = arc.toFixed(1) + 'px';
    c.st.style.marginLeft = (-arc / 2).toFixed(1) + 'px';
    if (c.chin) c.chin.style.transform = 'translate3d(-50%,0,' + (R * (c.ct - 1) + 1).toFixed(1) + 'px)';
  }
  /* F1 to F4 and Space pick a track while the tracks console is on screen. */
  trackKey(e) {
    var i = e.code === 'Space' ? 4 : /^F[1-4]$/.test(e.code) ? +e.code.slice(1) - 1 : -1;
    if (i < 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || (this.kbd && this.kbd.cap)) return false;
    var r = this.el.root,
      ct = r && r.querySelector('.ct'),
      vh = window.innerHeight || 800;
    if (!ct) return false;
    var b = ct.getBoundingClientRect();
    if (b.top > vh * 0.72 || b.bottom < vh * 0.3) return false;
    var a = document.activeElement;
    /* Space on a focused button should press that button, unless it is one of the track keys. */
    if (e.code === 'Space' && a && a.closest && a.closest('button, summary') && !a.closest('.ct .kbd')) return false;
    e.preventDefault();
    if (e.repeat) return true;
    var keys = ct.querySelectorAll('.tk'),
      k = keys[i];
    if (k) {
      k.classList.add('is-down');
      setTimeout(function () {
        k.classList.remove('is-down');
      }, 160);
    }
    this.snd('keyDown', i === 4 ? 0.9 : 0.8, i === 4 ? 0.72 : 1, 0);
    this.setState({ track: i, autoT: false });
    return true;
  }
  kbBoardOf(k) {
    var K = this.kbd;
    for (var i = 0; i < K.boards.length; i++) if (K.boards[i].el.contains(k)) return K.boards[i];
    return K.boards[0];
  }
  kbDip(k, v) {
    if (this.isRM()) return;
    this.kbBoardOf(k).dv += v;
  }
  /* "In focus": the board takes every key, function keys included, until the visitor holds Esc, clicks away or scrolls past it. */
  kbCap(on) {
    var K = this.kbd;
    if (!K || K.cap === on) return;
    K.cap = on;
    clearTimeout(K.escT);
    if (on) {
      K.wrap.setAttribute('data-cap', '1');
      K.wrap.removeAttribute('data-out');
      if (K.hint) K.hint.textContent = 'Hold Esc to leave the keyboard';
    } else {
      K.wrap.removeAttribute('data-cap');
      K.wrap.removeAttribute('data-esc');
    }
  }
  kbEscHint() {
    var K = this.kbd;
    if (!K || !K.cap) return;
    K.wrap.removeAttribute('data-esc');
    void K.wrap.offsetWidth;
    K.wrap.setAttribute('data-esc', '1');
  }
  /* Esc: a tap closes the open card and flashes the hint; holding it gives the keys back to the page. */
  kbEsc(e) {
    var K = this.kbd,
      self = this;
    if (!K || (!K.sel && !K.cap)) return false;
    if (e.repeat) return true;
    if (K.sel) {
      var was = K.sel;
      this.kbPress(null);
      if (was.focus) was.focus({ preventScroll: true });
    }
    if (K.cap) {
      this.kbFlash(K.codes.Escape);
      this.kbEscHint();
      clearTimeout(K.escT);
      K.escT = setTimeout(function () {
        self.kbCap(false);
        self.snd('keyUp', 0.9, 0.8, 0);
        if (K.hint) K.hint.textContent = 'Keys are yours again. Click the keyboard to come back.';
        K.wrap.setAttribute('data-out', '1');
        clearTimeout(K.outT);
        K.outT = setTimeout(function () {
          K.wrap.removeAttribute('data-out');
        }, 2600);
      }, 650);
    }
    return true;
  }
  kbEscUp() {
    var K = this.kbd;
    if (K) clearTimeout(K.escT);
  }
  kbFlash(k) {
    if (!k) return;
    k.setAttribute('data-on', '1');
    setTimeout(function () {
      k.removeAttribute('data-on');
    }, 170);
  }
  /* Select a key (or pass null to let go). All state lives in data attributes, so nothing else on the page can undo it. */
  kbPress(k) {
    var K = this.kbd;
    if (!K) return;
    if (K.sel) K.sel.removeAttribute('data-on');
    if (!k || k === K.sel) {
      if (K.sel) this.snd('keyUp', 0.8, 1, 0);
      K.sel = null;
      K.wrap.removeAttribute('data-sel');
      return;
    }
    var d = this.SP[+k.getAttribute('data-kk')],
      set = function (sel, v) {
        var el = K.wrap.querySelector(sel);
        if (el) el.textContent = v;
      };
    K.sel = k;
    k.setAttribute('data-on', '1');
    var im = K.wrap.querySelector('[data-kbi]');
    if (im) im.src = d[1];
    set('[data-kbn]', d[0]);
    set('[data-kbc]', (d[3] === 'RCVC' || d[3] === 'RCIG' || d[3].indexOf('RCVC and') === 0 ? 'Partner of ' : 'Worked with ') + d[3]);
    var a = K.wrap.querySelector('[data-kbl]');
    if (d[2]) {
      K.wrap.removeAttribute('data-nolink');
      if (a) {
        a.href = d[2];
        a.textContent = 'Open ' + d[2].replace(/^https?:\/\/(www2?\.)?/, '').split('/')[0];
      }
    } else K.wrap.setAttribute('data-nolink', '1');
    K.wrap.setAttribute('data-sel', '1');
    var kr = k.getBoundingClientRect();
    K.below = kr.top - K.pop.offsetHeight - 18 < 84;
    if (K.below) K.pop.setAttribute('data-below', '1');
    else K.pop.removeAttribute('data-below');
    this.kbPlace();
  }
  /* Keep the card attached to its key while the board moves. */
  kbPlace() {
    var K = this.kbd;
    if (!K || !K.sel) return;
    var kr = K.sel.getBoundingClientRect(),
      wr = K.wrap.getBoundingClientRect(),
      x = kr.left + kr.width / 2 - wr.left;
    var pw = K.pop.offsetWidth,
      ph = K.pop.offsetHeight,
      left = Math.max(0, Math.min(wr.width - pw, x - pw / 2)),
      top = K.below ? kr.bottom - wr.top + 18 : kr.top - wr.top - ph - 18;
    K.pop.style.transform = 'translate3d(' + left.toFixed(1) + 'px,' + top.toFixed(1) + 'px,0)';
    K.pop.style.setProperty('--ax', Math.max(18, Math.min(pw - 18, x - left)).toFixed(1) + 'px');
  }
  kbInView() {
    var K = this.kbd;
    if (!K) return false;
    var r = K.stage.getBoundingClientRect(),
      vh = window.innerHeight || 800;
    return r.bottom > 140 && r.top < vh - 140;
  }
  /* Typing on a real keyboard presses the key in the same place on this one. Letters and numbers work whenever the board is on screen;
   Tab, Enter, Shift, Caps Lock, Backspace, Space and Ctrl only once the board is in focus, so they keep their normal jobs otherwise. */
  kbType(e) {
    var K = this.kbd;
    if (!K || e.metaKey || (e.altKey && !/^Alt/.test(e.code)) || (e.ctrlKey && e.key !== 'Control')) return false;
    var k = K.codes[e.code];
    if (!k || e.code === 'Escape' || !this.kbInView()) return false;
    var fn = /^(Tab|Enter|CapsLock|Shift|Control|Alt|Space|Backspace|ContextMenu)/.test(e.code);
    if (fn && !K.cap) return false;
    e.preventDefault();
    if (e.repeat) return true;
    this.kbCap(true);
    this.snd('keyDown', 0.9, fn ? 0.82 : 1, 0);
    this.kbDip(k, 70);
    if (k.hasAttribute('data-kk')) {
      if (k !== K.sel) this.kbPress(k);
    } else {
      this.kbFlash(k);
      if (e.code === 'Space') k.click();
    }
    return true;
  }
  kbOutside(e) {
    var K = this.kbd;
    if (!K) return;
    var t = e.target && e.target.closest ? e.target : null;
    if (K.sel && !(t && t.closest('[data-kk],[data-kbp]'))) this.kbPress(null);
    if (K.cap && !(t && t.closest('[data-kbw]'))) this.kbCap(false);
  }
  /* Function row: show one kind of night in the strip above the board. */
  kbFilter(kind) {
    var K = this.kbd;
    if (!K || !K.fst) return;
    var n = 0,
      w = 0,
      NAMES = {
        '': 'All nights',
        net: 'Networking nights',
        talk: 'Panels and speaker nights',
        case: 'Case competitions',
        pitch: 'Launch Your Big Idea',
        club: 'Clubs fairs',
      };
    K.fkeys.forEach(function (f) {
      if (f.getAttribute('data-fk') === kind) f.setAttribute('data-fon', '1');
      else f.removeAttribute('data-fon');
    });
    K.fst.removeAttribute('data-still');
    K.fst.style.transform = '';
    Array.prototype.forEach.call(K.fst.children, function (f) {
      var on = !kind || f.getAttribute('data-kind') === kind;
      if (on) {
        f.removeAttribute('data-off');
        if (!f.classList.contains('sp-dup')) {
          n++;
          w += f.offsetWidth + 14;
        }
      } else f.setAttribute('data-off', '1');
    });
    if (w < K.fst.parentNode.clientWidth + 40) K.fst.setAttribute('data-still', '1');
    if (K.fsl) K.fsl.textContent = NAMES[kind] + ' · ' + n + (n === 1 ? ' photo' : ' photos');
    this.snd('tick');
  }
  /* Per frame: the board leans a little toward the pointer and settles after a press; the card follows its key; photo strips drift. */
  evFx(v, vh, dt) {
    var sec = this.evSec;
    if (!sec) return;
    var self = this,
      rm = this.isRM(),
      sr = sec.getBoundingClientRect();
    var K = this.kbd;
    if (K && (K.cap || K.sel) && !this.kbInView()) {
      this.kbCap(false);
      if (K.sel) this.kbPress(null);
    }
    if (sr.bottom < v.top - 200 || sr.top > v.top + vh + 200) return;
    if (K && !rm) {
      var b = K.stage.getBoundingClientRect(),
        px = this.ptr.x,
        py = this.ptr.y,
        near = px >= 0 && px > b.left - 160 && px < b.right + 160 && py > b.top - 220 && py < b.bottom + 160;
      var nx = near ? Math.max(-1, Math.min(1, (px - (b.left + b.width / 2)) / (b.width / 2))) : 0,
        ny = near ? Math.max(-1, Math.min(1, (py - (b.top + b.height / 2)) / (b.height / 2 + 160))) : 0,
        ease = 1 - Math.exp(-dt * 7),
        st = Math.min(dt, 0.033);
      K.boards.forEach(function (o) {
        o.rx += (o.rx0 - ny * 1.6 * o.gain - o.rx) * ease;
        o.rz += (o.rz0 + nx * 2.6 * o.gain - o.rz) * ease;
        /* come to a full stop, so a key near the pointer is not still creeping under it */
        if (Math.abs(o.rz0 + nx * 2.6 * o.gain - o.rz) < 0.03) o.rz = o.rz0 + nx * 2.6 * o.gain;
        if (Math.abs(o.rx0 - ny * 1.6 * o.gain - o.rx) < 0.03) o.rx = o.rx0 - ny * 1.6 * o.gain;
        o.dv += (-260 * o.dip - 24 * o.dv) * st;
        o.dip += o.dv * st;
        o.el.style.setProperty('--rx', o.rx.toFixed(2) + 'deg');
        o.el.style.setProperty('--rz', o.rz.toFixed(2) + 'deg');
        o.el.style.setProperty('--dip', o.dip.toFixed(2) + 'px');
      });
      if (K.sel) this.kbPlace();
    }
    (this.spTracks || []).forEach(function (t, i) {
      if ((rm && !t.__curve) || t.hasAttribute('data-still')) return;
      var tr = t.getBoundingClientRect();
      if (tr.bottom < v.top - 100 || tr.top > v.top + vh + 100) return;
      var half = t.scrollWidth / 2,
        d = +t.getAttribute('data-spt'),
        sp = +(t.getAttribute('data-spv') || 30);
      if (half < 50) return;
      if (!rm && !(t.parentNode.matches && t.parentNode.matches(':hover, :focus-within')))
        self.spX[i] = ((self.spX[i] || 0) + dt * sp) % half;
      var tx = d < 0 ? -(self.spX[i] || 0) : (self.spX[i] || 0) - half;
      t.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,0)';
      if (t.__curve) {
        var c = self.cmon,
          kids = t.children;
        self.curveLayout();
        if (t.__w !== c.w) {
          t.__w = c.w;
          t.__m = Array.prototype.map.call(kids, function (f) {
            return [f.offsetLeft + f.offsetWidth / 2, f.offsetWidth];
          });
        }
        for (var ci = 0; ci < kids.length; ci++) {
          var f = kids[ci],
            fw = t.__m[ci][1],
            sx = t.__m[ci][0] + tx - c.arc / 2;
          if (c.flat) {
            if (f.__c) {
              f.__c = 0;
              f.style.transform = '';
              f.style.clipPath = '';
              f.removeAttribute('data-out');
            }
            continue;
          }
          var over = Math.abs(sx) + fw / 2 - (c.arc / 2 - 13);
          if (over >= fw) {
            if (f.__c !== 2) {
              f.__c = 2;
              f.setAttribute('data-out', '1');
            }
            continue;
          }
          if (f.__c === 2) f.removeAttribute('data-out');
          f.__c = 1;
          var th = sx / c.R,
            off = (fw * fw) / (8 * c.R) + 2;
          f.style.transform =
            'translate3d(' +
            (c.R * Math.sin(th) - sx - Math.sin(th) * off).toFixed(2) +
            'px,0,' +
            (c.R * (c.ct - Math.cos(th)) + Math.cos(th) * off).toFixed(2) +
            'px) rotateY(' +
            (-th * 57.2958).toFixed(3) +
            'deg)';
          var cp = over > 0 ? (sx > 0 ? 'inset(0 ' + over.toFixed(1) + 'px 0 0)' : 'inset(0 0 0 ' + over.toFixed(1) + 'px)') : '';
          if (cp !== f.__cp) {
            f.__cp = cp;
            f.style.clipPath = cp;
          }
        }
      }
    });
  }
  measureKeys() {
    var self = this;
    var pile = this.el.pile;
    if (!pile) return;
    this.W = pile.clientWidth;
    this.H = pile.clientHeight;
    this.bodies = this.keyEls.map(function (el, i) {
      return {
        x: el ? el.offsetLeft : 0,
        y: el ? el.offsetTop : 0,
        w: el ? el.offsetWidth : 60,
        h: el ? el.offsetHeight : 54,
        vx: 0,
        vy: 0,
        a: 0,
        drag: false,
        cool: 0,
      };
    });
  }
  dropIn() {
    var self = this;
    this.bodies.forEach(function (b, i) {
      b.y -= 420 + i * 46;
      b.vx = (Math.random() - 0.5) * 120;
    });
    this.renderBodies();
  }
  /* The pile's floor follows the hero's real height, which can change after fonts load. */
  /* The pointer is a small keycap. Over anything clickable it widens and names what a click does;
     over a sponsor it shows the sponsor's name. Its hot spot is the blue corner. */
  cursorFx() {
    var el = this.el.cur,
      r = this.el.root;
    if (!r) return;
    if (!el) el = this.el.cur = r.querySelector('[data-cur]');
    if (!el || !this.state.cur) return;
    var px = this.ptr.x,
      py = this.ptr.y;
    if (px < 0 || this.isRM()) {
      el.style.opacity = '0';
      return;
    }
    el.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0)';
    var u = document.elementFromPoint(px, py),
      lab = '';
    if (u && u.closest) {
      var tip = u.closest('[data-tip]');
      if (u.closest('input, textarea, select')) lab = null;
      else if (tip) lab = tip.getAttribute('data-tip');
      else if (u.closest('.pk')) lab = 'Drag';
      else if (u.closest('.card')) lab = u.closest('button, a') ? 'Press' : 'Drag';
      else if (u.closest('.ts-row')) lab = 'Peek';
      else if (u.closest('a[href^="#"]')) lab = 'Go';
      else if (u.closest('a')) lab = 'Open';
      else if (u.closest('button, .ghost, summary')) lab = 'Press';
    }
    el.style.opacity = lab === null ? '0' : '1';
    if (lab !== this.curLab) {
      this.curLab = lab;
      el.classList.toggle('has-l', !!lab);
      var l = el.querySelector('[data-curl]');
      if (l) l.textContent = lab || '';
    }
  }
  watchPile() {
    var self = this,
      pile = this.el.pile;
    if (!pile || this.pileRO || !window.ResizeObserver) return;
    this.pileRO = new ResizeObserver(function () {
      self.resize();
    });
    this.pileRO.observe(pile);
  }
  resize() {
    var pile = this.el.pile;
    if (!pile || !this.state.live) return;
    this.W = pile.clientWidth;
    this.H = pile.clientHeight;
    var W = this.W;
    this.bodies.forEach(function (b) {
      if (b.x + b.w > W) b.x = Math.max(0, W - b.w);
    });
  }
  renderBodies() {
    var els = this.keyEls;
    this.bodies.forEach(function (b, i) {
      var el = els[i];
      if (el) el.style.transform = 'translate3d(' + b.x.toFixed(1) + 'px,' + b.y.toFixed(1) + 'px,0) rotate(' + b.a.toFixed(3) + 'rad)';
    });
  }
  step(dt) {
    var B = this.bodies,
      W = this.W,
      H = this.H,
      g = 2400,
      e = 0.28,
      n = B.length,
      i,
      j,
      it;
    for (i = 0; i < n; i++) {
      var b = B[i];
      b.ground = false;
      if (b.drag) continue;
      b.vy += g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.y + b.h > H) {
        b.y = H - b.h;
        if (b.vy > 0) {
          if (b.vy > this.hitW) this.hitW = b.vy;
          b.vy = b.vy > 90 ? -b.vy * e : 0;
        }
        b.ground = true;
      }
      if (b.y < -700) {
        b.y = -700;
        b.vy = Math.abs(b.vy) * 0.3;
      }
      if (b.x < 0) {
        b.x = 0;
        if (b.vx < 0) {
          if (-b.vx > this.hitW) this.hitW = -b.vx;
          b.vx = -b.vx * 0.5;
        }
      }
      if (b.x + b.w > W) {
        b.x = W - b.w;
        if (b.vx > 0) {
          if (b.vx > this.hitW) this.hitW = b.vx;
          b.vx = -b.vx * 0.5;
        }
      }
    }
    for (it = 0; it < 4; it++) {
      for (i = 0; i < n; i++)
        for (j = i + 1; j < n; j++) {
          var A = B[i],
            C = B[j];
          var ox = Math.min(A.x + A.w, C.x + C.w) - Math.max(A.x, C.x);
          if (ox <= 0) continue;
          var oy = Math.min(A.y + A.h, C.y + C.h) - Math.max(A.y, C.y);
          if (oy <= 0) continue;
          var ia = A.drag ? 0 : 1,
            ic = C.drag ? 0 : 1,
            sum = ia + ic;
          if (!sum) continue;
          if (ox < oy) {
            var dx = A.x + A.w / 2 < C.x + C.w / 2 ? 1 : -1;
            A.x -= (dx * ox * ia) / sum;
            C.x += (dx * ox * ic) / sum;
            var rv = (C.vx - A.vx) * dx;
            if (rv < 0) {
              if (-rv > this.hitK) this.hitK = -rv;
              var jx = (-(1 + e) * rv) / sum;
              A.vx -= jx * ia * dx;
              C.vx += jx * ic * dx;
            }
          } else {
            var dy = A.y + A.h / 2 < C.y + C.h / 2 ? 1 : -1;
            A.y -= (dy * oy * ia) / sum;
            C.y += (dy * oy * ic) / sum;
            var rvy = (C.vy - A.vy) * dy;
            if (rvy < 0) {
              if (-rvy > this.hitK) this.hitK = -rvy;
              var jy = (-(1 + e) * rvy) / sum;
              A.vy -= jy * ia * dy;
              C.vy += jy * ic * dy;
            }
            var top = dy > 0 ? A : C,
              bot = dy > 0 ? C : A;
            if (Math.abs(top.vy - bot.vy) < 60) {
              top.ground = true;
              top.vy = bot.vy;
            }
          }
        }
    }
    for (i = 0; i < n; i++) {
      var k = B[i];
      if (k.drag) {
        k.a += (k.vx * 0.0004 - k.a) * Math.min(1, dt * 10);
        continue;
      }
      if (k.ground) {
        k.vx *= Math.pow(0.02, dt);
        if (Math.abs(k.vx) < 4) k.vx = 0;
      }
      var target = k.ground ? 0 : Math.max(-0.6, Math.min(0.6, k.vx * 0.0012));
      k.a += (target - k.a) * Math.min(1, dt * (k.ground ? 12 : 4));
      if (k.cool > 0) k.cool -= dt;
    }
    /* Every real knock makes a sound: a clack for key on key, a duller thud for the floor and
       walls. Keys that are only resting on each other stay under the threshold. */
    var loud = performance.now() > this.hitQuiet;
    if (loud && this.hitK > 170) this.snd('clack', (this.hitK - 170) / 1900, undefined, 60);
    if (loud && this.hitW > 190) this.snd('thud', (this.hitW - 190) / 2100, undefined, 60);
    this.hitK = 0;
    this.hitW = 0;
  }
  onKeyPointerDown(i, e) {
    if (this.isRM() || !this.state.live) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    var pile = this.el.pile,
      b = this.bodies[i];
    if (!pile || !b) return;
    var pr = pile.getBoundingClientRect();
    this.drag = {
      i: i,
      id: e.pointerId,
      ox: e.clientX - pr.left - b.x,
      oy: e.clientY - pr.top - b.y,
      lx: e.clientX,
      ly: e.clientY,
      lt: performance.now(),
      moved: 0,
      vx: 0,
      vy: 0,
    };
    b.drag = true;
    b.vx = 0;
    b.vy = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
    this.hitQuiet = 0;
    if (this.keyEls[i]) this.keyEls[i].classList.add('is-grab');
  }
  onKeyTap(i, e) {
    if (this.isRM() || !this.state.live) return;
    var b = this.bodies[i];
    if (!b) return;
    if (e.detail === 0 || this.lastMoved < 6) {
      this.pileHot = performance.now();
      b.vy = -950 - Math.random() * 300;
      b.vx = (Math.random() - 0.5) * 700;
    }
    this.lastMoved = 0;
  }
  onPilePush(e) {
    if (this.drag || this.isRM() || !this.state.live) return;
    var now = performance.now(),
      p = this.push,
      dt = Math.max(8, now - p.t) / 1000;
    var vx = (e.clientX - p.x) / dt,
      vy = (e.clientY - p.y) / dt;
    p.x = e.clientX;
    p.y = e.clientY;
    p.t = now;
    if (dt > 0.1 || Math.abs(vx) + Math.abs(vy) < 500) return;
    this.pileHot = now;
    var pr = this.el.pile.getBoundingClientRect(),
      px = e.clientX - pr.left,
      py = e.clientY - pr.top;
    this.bodies.forEach(function (b) {
      if (b.cool > 0 || px < b.x - 6 || px > b.x + b.w + 6 || py < b.y - 6 || py > b.y + b.h + 6) return;
      b.vx += Math.max(-900, Math.min(900, vx * 0.35));
      b.vy = Math.min(b.vy, -260 - Math.min(500, Math.abs(vy) * 0.25));
      b.cool = 0.18;
    });
  }
  winMove(e) {
    this.ptr.x = e.clientX;
    this.ptr.y = e.clientY;
    this.ptrType = e.pointerType;
    if (e.pointerType === 'mouse' && !this.state.cur) this.setState({ cur: true });
    var d = this.drag;
    if (d && e.pointerId === d.id) {
      var pr = this.el.pile.getBoundingClientRect(),
        b = this.bodies[d.i],
        now = performance.now(),
        dt = Math.max(8, now - d.lt) / 1000;
      var nx = e.clientX - pr.left - d.ox,
        ny = e.clientY - pr.top - d.oy;
      d.vx = d.vx * 0.5 + ((e.clientX - d.lx) / dt) * 0.5;
      d.vy = d.vy * 0.5 + ((e.clientY - d.ly) / dt) * 0.5;
      d.moved += Math.abs(e.clientX - d.lx) + Math.abs(e.clientY - d.ly);
      d.lx = e.clientX;
      d.ly = e.clientY;
      d.lt = now;
      b.x = Math.max(0, Math.min(this.W - b.w, nx));
      b.y = Math.max(-700, Math.min(this.H - b.h, ny));
      b.vx = d.vx;
    }
    var c = this.cardDrag;
    if (c && e.pointerId === c.id) {
      c.dx = e.clientX - c.sx;
      c.dy = e.clientY - c.sy;
      var card = this.cardEls[c.i];
      if (card)
        card.style.transform =
          'translate(' + c.dx + 'px,' + c.dy + 'px) rotate(' + Math.max(-4, Math.min(4, c.dx * 0.012)).toFixed(2) + 'deg)';
      if (this.el.desk) this.el.desk.classList.toggle('is-over', this.overDesk(card));
    }
  }
  winUp(e) {
    var d = this.drag;
    if (d && e.pointerId === d.id) {
      var b = this.bodies[d.i];
      b.drag = false;
      if (performance.now() - d.lt > 80) {
        d.vx = 0;
        d.vy = 0;
      }
      b.vx = Math.max(-2600, Math.min(2600, d.vx));
      b.vy = Math.max(-2600, Math.min(2600, d.vy));
      this.lastMoved = d.moved;
      this.pileHot = performance.now();
      if (this.keyEls[d.i]) this.keyEls[d.i].classList.remove('is-grab');
      this.drag = null;
    }
    var c = this.cardDrag;
    if (c && e.pointerId === c.id) {
      var card = this.cardEls[c.i];
      if (this.overDesk(card)) {
        this.setState({ claimed: c.i });
        this.deskThunk();
      }
      if (this.el.desk) this.el.desk.classList.remove('is-over');
      if (card) card.classList.remove('is-drag');
      this.springBack(card, c.dx, c.dy);
      this.cardDrag = null;
    }
  }

  /* ---------- challenge cards ---------- */
  setupDeal() {
    var self = this,
      r = this.el.root,
      wrap = r ? r.querySelector('.cards') : null;
    if (!wrap || !window.IntersectionObserver || (this.mq && this.mq.matches) || this.props.motion === 'calm') return;
    var cards = Array.prototype.slice.call(wrap.querySelectorAll('.card'));
    if (!cards.length || !cards[0].animate) return;
    this.dealCards = cards;
    cards.forEach(function (c) {
      c.style.opacity = '0';
    });
    this.dealIO = new IntersectionObserver(
      function (es) {
        if (
          !es.some(function (e) {
            return e.isIntersecting;
          })
        )
          return;
        if (self.dealIO) {
          self.dealIO.disconnect();
          self.dealIO = null;
        }
        self.deal(cards);
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    this.dealIO.observe(wrap);
  }
  deal(cards) {
    var self = this,
      rm = this.isRM(),
      o = cards[0].getBoundingClientRect(),
      n = cards.length,
      ROT = [-4, 5, -6, 3];
    cards.forEach(function (c, i) {
      c.style.opacity = '';
      if (rm) return;
      if (c.classList.contains('card-open')) {
        c.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0px)' },
          ],
          { duration: 320, delay: 320 + n * 150, easing: 'ease-out', fill: 'backwards' },
        );
        return;
      }
      var b = c.getBoundingClientRect(),
        dx = o.left - b.left,
        dy = o.top - b.top - i * 7;
      var from = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + ROT[i % 4] + 'deg)';
      var mid =
        'translate(' +
        (dx * 0.45).toFixed(1) +
        'px,' +
        (dy * 0.45 - 34).toFixed(1) +
        'px) rotate(' +
        (-ROT[i % 4] * 0.6).toFixed(1) +
        'deg)';
      c.animate(
        [
          { transform: from, offset: 0 },
          { transform: mid, offset: 0.55 },
          { transform: 'translate(0px,0px) rotate(0deg)', offset: 1 },
        ],
        { duration: 520, delay: 320 + (n - 1 - i) * 150, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'backwards' },
      );
      setTimeout(
        function () {
          self.snd('flick', undefined, undefined, 0);
        },
        330 + (n - 1 - i) * 150,
      );
    });
  }
  claimCard(i) {
    var self = this;
    if (this.state.autoT) this.setState({ autoT: false });
    if (this.flying) return;
    if (this.state.claimed === i) {
      this.setState({ claimed: -1 });
      return;
    }
    var card = this.cardEls[i],
      desk = this.el.desk;
    if (this.isRM() || !card || !desk || !card.animate) {
      this.setState({ claimed: i });
      return;
    }
    var a = card.getBoundingClientRect(),
      b = desk.getBoundingClientRect();
    var dx = b.left + b.width / 2 - (a.left + a.width / 2),
      dy = b.top + b.height / 2 - (a.top + a.height / 2);
    var end = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(7deg) scale(0.42)';
    this.flying = true;
    this.snd('whoosh');
    card.classList.add('is-fly');
    var an = card.animate(
      [
        { transform: 'translate(0px,0px) rotate(0deg) scale(1)', opacity: 1, offset: 0 },
        {
          transform: 'translate(' + (dx * 0.1).toFixed(1) + 'px,' + (dy * 0.1 - 48).toFixed(1) + 'px) rotate(-5deg) scale(1.04)',
          opacity: 1,
          offset: 0.3,
        },
        { transform: end, opacity: 1, offset: 0.9 },
        { transform: end, opacity: 0, offset: 1 },
      ],
      { duration: 640, easing: 'cubic-bezier(.5,0,.3,1)' },
    );
    an.onfinish = function () {
      card.classList.remove('is-fly');
      self.flying = false;
      self.setState({ claimed: i });
      self.deskThunk();
      card.animate(
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        { duration: 260, easing: 'ease-out' },
      );
    };
  }
  deskThunk() {
    var d = this.el.desk;
    this.snd('thunk');
    if (!d || this.isRM()) return;
    d.classList.remove('thunk');
    void d.offsetWidth;
    d.classList.add('thunk');
    setTimeout(function () {
      d.classList.remove('thunk');
    }, 380);
  }
  onCardDown(i, e) {
    if (e.pointerType === 'touch') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest('button, a')) return;
    if (this.state.autoT) this.setState({ autoT: false });
    var card = this.cardEls[i];
    if (!card) return;
    this.cardDrag = { i: i, id: e.pointerId, sx: e.clientX, sy: e.clientY, dx: 0, dy: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}
    card.classList.add('is-drag');
  }
  overDesk(card) {
    var desk = this.el.desk;
    if (!desk || !card) return false;
    var a = card.getBoundingClientRect(),
      d = desk.getBoundingClientRect(),
      cx = a.left + a.width / 2,
      cy = a.top + a.height / 2;
    return cx > d.left && cx < d.right && cy > d.top && cy < d.bottom;
  }
  springBack(card, x, y) {
    if (!card) return;
    if (this.isRM()) {
      card.style.transform = '';
      return;
    }
    var vx = 0,
      vy = 0,
      last = performance.now();
    var tick = function (t) {
      var dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      var ax = -320 * x - 22 * vx,
        ay = -320 * y - 22 * vy;
      vx += ax * dt;
      vy += ay * dt;
      x += vx * dt;
      y += vy * dt;
      if (Math.abs(x) + Math.abs(y) < 0.4 && Math.abs(vx) + Math.abs(vy) < 4) {
        card.style.transform = '';
        return;
      }
      card.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + (x * 0.012).toFixed(2) + 'deg)';
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- scroll ---------- */
  scroller() {
    var se = document.scrollingElement || document.documentElement;
    if (se.scrollHeight > se.clientHeight + 4) return se;
    var n = this.el.root ? this.el.root.parentElement : null;
    while (n && n !== document.body) {
      var cs = getComputedStyle(n);
      if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 4) return n;
      n = n.parentElement;
    }
    return null;
  }
  view() {
    var sc = this.sc,
      se = document.scrollingElement || document.documentElement;
    if (!sc || sc === se) return { top: 0, h: window.innerHeight };
    var r = sc.getBoundingClientRect();
    return { top: r.top, h: sc.clientHeight };
  }
  showGeom() {
    var show = this.el.show,
      pin = this.el.pin;
    if (!show || !pin) return null;
    var sticky = getComputedStyle(pin).position === 'sticky';
    var total = show.offsetHeight - pin.offsetHeight;
    if (!sticky || total < 50) return null;
    var v = this.view(),
      r = show.getBoundingClientRect(),
      pt = parseFloat(getComputedStyle(pin).top) || 0;
    return { total: total, p: Math.max(0, Math.min(1, (pt - (r.top - v.top)) / total)) };
  }
  scrubTo(p) {
    var g = !this.isRM() && this.sc ? this.showGeom() : null;
    if (g) {
      this.sc.scrollTop += (p - g.p) * g.total;
    } else {
      this.manualP = p;
      this.applyShow(p, true);
    }
  }
  applyShow(p, force) {
    if (!force && Math.abs(p - this.lastP) < 0.0004) return;
    this.lastP = p;
    var u = p * 680,
      m = Math.min(600, u),
      L = Math.max(0, Math.min(1, (u - 600) / 80)),
      S = this.sched,
      F = 26,
      k,
      act = 0;
    for (k = 0; k < S.length; k++) if (m >= S[k][2] - 0.01) act = k;
    (this.scenes || []).forEach(function (el) {
      var i = +el.getAttribute('data-scene');
      if (i === 6) return;
      var s0 = S[i][2],
        s1 = i < 5 ? S[i + 1][2] : 1e9;
      var fin = i === 0 ? 1 : Math.max(0, Math.min(1, (m - s0 + F / 2) / F));
      var fout = Math.max(0, Math.min(1, (s1 + F / 2 - m) / F));
      var o = Math.min(fin, fout);
      el.style.opacity = o.toFixed(3);
      el.style.transform = 'translateY(' + ((1 - o) * (m < s0 ? 14 : -14)).toFixed(1) + 'px)';
      el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    });
    var loc = Math.max(0, Math.min(1, (m - 420) / 120)),
      on = Math.ceil(loc * 18);
    (this.seats || []).forEach(function (el, i) {
      el.classList.toggle('on', i < on);
    });
    (this.schedRows || []).forEach(function (el, i) {
      el.classList.toggle('is-on', i === act);
    });
    var hh = 10 + Math.floor(m / 60),
      mm = Math.floor((m % 60) / 5) * 5;
    if (m >= 600) {
      hh = 20;
      mm = 0;
    }
    var label = hh + ':' + (mm < 10 ? '0' : '') + mm;
    if (this.el.clock) this.el.clock.textContent = label;
    this.moveCrew(m);
    this.lightsOut(L);
    if (this.rail) this.rail.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (this.el.range) {
      this.el.range.style.setProperty('--p', p.toFixed(4));
      this.el.range.value = String(Math.round(u / 5) * 5);
      this.el.range.setAttribute('aria-valuetext', label + ', ' + S[act][1]);
    }
  }
  lightsOut(L) {
    var c = function (x) {
        return Math.max(0, Math.min(1, x));
      },
      lo = this.lo || {},
      t = this.tube;
    var a = c(L / 0.18),
      b = c((L - 0.18) / 0.14);
    if (t) t.style.transform = L <= 0 ? '' : 'scale(' + (1 - b * 0.999).toFixed(3) + ',' + (1 - a * 0.985).toFixed(3) + ')';
    if (lo.out) {
      lo.out.style.opacity = L > 0.001 ? '1' : '0';
      lo.out.style.visibility = L > 0.001 ? 'visible' : 'hidden';
      lo.out.style.transform = 'none';
    }
    var ol = c((L - 0.3) / 0.15),
      oh = c((L - 0.5) / 0.2),
      ot = c((L - 0.7) / 0.15),
      om = c((L - 0.84) / 0.14);
    if (lo.logo) {
      lo.logo.style.opacity = ol.toFixed(3);
      lo.logo.style.transform = 'translateY(' + ((1 - ol) * -56).toFixed(1) + 'px)';
      lo.logo.classList.toggle('is-pressed', L > 0.54 && L < 0.72);
    }
    if (lo.h) {
      lo.h.style.opacity = oh.toFixed(3);
      lo.h.style.transform = 'scale(' + (1.35 - 0.35 * oh).toFixed(3) + ')';
    }
    if (lo.t) {
      lo.t.style.opacity = ot.toFixed(3);
      lo.t.style.transform = 'translateY(' + ((1 - ot) * 12).toFixed(1) + 'px)';
    }
    if (lo.m) {
      lo.m.style.opacity = om.toFixed(3);
    }
  }
  moveCrew(m) {
    var self = this,
      rm = this.isRM();
    var at = function (pts, t) {
      if (t <= pts[0][0]) return pts[0][1];
      for (var k = 1; k < pts.length; k++) {
        if (t <= pts[k][0]) {
          var a = pts[k - 1],
            b = pts[k],
            u = (t - a[0]) / (b[0] - a[0]);
          return a[1] + (b[1] - a[1]) * u;
        }
      }
      return pts[pts.length - 1][1];
    };
    (this.ppl || []).forEach(function (el) {
      var i = +el.getAttribute('data-who'),
        path = self.paths[i];
      if (!path) return;
      var x = at(path, m),
        px = self.prevX[i],
        dx = px === undefined ? 0 : x - px;
      self.prevX[i] = x;
      el.style.left = x.toFixed(2) + '%';
      if (Math.abs(dx) > 0.01) el.style.transform = dx < 0 ? 'scaleX(-1)' : '';
      var walking = !rm && Math.abs(dx) > 0.01;
      el.classList.toggle('walk', walking);
      if (walking) self.walkOn = true;
      el.classList.toggle('type', !walking && i < 4 && m >= 300 && m < 360);
      el.classList.toggle('cheer', !walking && i < 4 && m >= 560 && m < 592);
    });
    if (this.sunEl) {
      var u = Math.max(0, Math.min(1, m / 600)),
        st = this.el.stage,
        W = st ? st.clientWidth : 600,
        sz = this.sunEl.offsetWidth || 30;
      var sx = 10 + u * (W - 20 - sz),
        sy = 6 + (1 - Math.sin(Math.PI * u)) * 22;
      this.sunEl.style.transform = 'translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px)';
    }
  }
  frame(dt) {
    this.frameN++;
    if (this.frameN % 30 === 1) this.sc = this.scroller();
    var v = this.view(),
      vh = v.h,
      self = this;
    this.flowFx(v, vh, dt);
    this.cursorFx();
    this.evFx(v, vh, dt);
    var hero = this.el.hero;
    if (hero) {
      var hr = hero.getBoundingClientRect(),
        sp = Math.max(0, v.top - hr.top);
      if (hr.bottom > v.top - 50) {
        this.fxY.forEach(function (el) {
          el.style.transform = 'translate3d(0,' + (sp * +el.getAttribute('data-ry')).toFixed(1) + 'px,0)';
        });
        this.fxX.forEach(function (el) {
          el.style.transform = 'translate3d(' + (sp * +el.getAttribute('data-rx')).toFixed(1) + 'px,0,0)';
        });
      }
    }
    if (this.el.strip && this.track) {
      var sr = this.el.strip.getBoundingClientRect(),
        off = (vh + v.top - sr.top) * 0.45,
        half = this.track.scrollWidth / 2;
      if (sr.bottom > v.top && sr.top < v.top + vh && half > 0)
        this.track.style.transform = 'translate3d(' + (-(Math.max(0, off) % half)).toFixed(1) + 'px,0,0)';
    }
    var me = this;
    (this.rows || []).forEach(function (row) {
      var r = row.getBoundingClientRect(),
        rc = r.top + r.height / 2 - v.top,
        t = Math.max(0, Math.min(1, (vh * 0.92 - rc) / (vh * 0.42)));
      var cl = function (x) {
        return Math.max(0, Math.min(1, x)).toFixed(3);
      };
      row.style.setProperty('--t', t.toFixed(3));
      row.style.setProperty('--s', cl((t - 0.3) / 0.25));
      row.style.setProperty('--o', cl((t - 0.56) / 0.16));
      row.style.setProperty('--i', cl((t - 0.6) / 0.16));
      row.style.setProperty('--b', cl((t - 0.74) / 0.2));
      row.style.setProperty('--u', cl((t - 0.84) / 0.16));
      var lg = row.querySelector('.logo');
      if (lg) {
        lg.classList.toggle('hold-c', t > 0.12);
        lg.classList.toggle('is-pressed', t > 0.28);
        var hc = t > 0.12,
          pr = t > 0.28;
        if (row._pr !== undefined && pr !== row._pr) me.snd(pr ? 'keyDown' : 'keyUp', pr ? 0.75 : 0.6, 0.86, 0);
        else if (row._hc !== undefined && hc && !row._hc) me.snd('keyDown', 0.45, 1.12, 0);
        row._pr = pr;
        row._hc = hc;
      }
    });
    var g = this.sc ? this.showGeom() : null;
    var lp = this.lastP;
    this.applyShow(g ? g.p : this.manualP);
    if (lp === this.lastP && this.walkOn) {
      (this.ppl || []).forEach(function (el) {
        el.classList.remove('walk');
      });
      this.walkOn = false;
    }
    if (this.el.cta && this.fxC) {
      var cr = this.el.cta.getBoundingClientRect(),
        ct = Math.max(0, Math.min(1, (vh + v.top - cr.top) / (vh * 0.8)));
      this.fxC.forEach(function (el) {
        el.style.transform = 'translate3d(' + ((1 - ct) * 220 * +el.getAttribute('data-cx')).toFixed(1) + 'px,0,0)';
      });
    }
    this.typeTrack(dt, vh, v);
    if (this.el.hz && this.el.hzPin && this.el.hzTrack) {
      var hz = this.el.hz,
        pin = this.el.hzPin,
        sticky = getComputedStyle(pin).position === 'sticky',
        tot = hz.offsetHeight - pin.offsetHeight;
      if (sticky && tot > 50) {
        var hr2 = hz.getBoundingClientRect(),
          pt2 = parseFloat(getComputedStyle(pin).top) || 0,
          hp = Math.max(0, Math.min(1, (pt2 - (hr2.top - v.top)) / tot));
        var hc = function (x) {
          return Math.max(0, Math.min(1, x));
        };
        this.el.hzTrack.style.transform = 'translate3d(' + (-75 * hp).toFixed(3) + '%,0,0)';
        var pos = hp * 3;
        this.hzPanels.forEach(function (el) {
          var n = +el.getAttribute('data-hp'),
            k = hc((pos - (n - 1) - 0.45) / 0.4),
            k2 = hc((pos - (n - 1) - 0.65) / 0.35);
          var key = el.querySelector('.hz-logo'),
            gh = el.querySelector('.hz-ghost'),
            posts = el.querySelectorAll('.post'),
            lts = el.querySelectorAll('.hz-lt');
          if (key) {
            var ov = k < 1 ? Math.sin(k * Math.PI) * 0.06 : 0;
            key.style.transform =
              k >= 1
                ? ''
                : 'translate3d(0,' +
                  ((1 - k) * -130).toFixed(1) +
                  '%,0) rotate(' +
                  ((1 - k) * -18).toFixed(2) +
                  'deg) scale(' +
                  (1 + ov).toFixed(3) +
                  ')';
            key.style.opacity = Math.min(1, k * 2).toFixed(3);
          }
          Array.prototype.forEach.call(lts, function (lt) {
            var j = +lt.getAttribute('data-j'),
              r0 = +lt.getAttribute('data-r'),
              y0 = +lt.getAttribute('data-y'),
              kl = hc((pos - (n - 1) - 0.2 - j * 0.07) / 0.32);
            lt.style.transform =
              'translate3d(0,' +
              ((1 - kl) * -150).toFixed(1) +
              '%,0) translateY(' +
              y0 +
              'px) rotate(' +
              (r0 + (1 - kl) * (j % 2 ? 24 : -24)).toFixed(2) +
              'deg)';
          });
          if (gh) gh.style.transform = 'translate3d(' + ((pos - n) * 10).toFixed(2) + '%,0,0)';
          Array.prototype.forEach.call(posts, function (pe, j) {
            var kj = hc(k2 * 1.6 - j * 0.3);
            pe.style.opacity = kj.toFixed(3);
            pe.style.transform = kj >= 1 ? '' : 'translate3d(0,' + ((1 - kj) * 60).toFixed(1) + 'px,0)';
          });
        });
        var fo = Math.max(0, Math.min(1, (0.85 - Math.abs(pos - 2)) / 0.35));
        if (this.el.hzFlood) this.el.hzFlood.style.opacity = fo.toFixed(3);
        this.el.hzPin.classList.toggle('is-light', fo > 0.5);
        var act = Math.round(pos);
        this.hzDots.forEach(function (d) {
          d.classList.toggle('on', +d.getAttribute('data-hd') === act);
        });
        if (this.hzRail) this.hzRail.style.transform = 'scaleX(' + hp.toFixed(4) + ')';
      }
    }
    if (this.el.foot && this.fks && this.fks.length) {
      var fr = this.el.foot.getBoundingClientRect(),
        ft = Math.max(0, Math.min(1, (vh * 1.0 + v.top - fr.top) / (vh * 0.75)));
      this.fks.forEach(function (el) {
        var i = +el.getAttribute('data-fk'),
          ti = 0.12 + i * 0.075;
        el.classList.toggle('blank', ft < ti);
        el.classList.toggle('hit', ft >= ti && ft < ti + 0.05);
      });
    }
    if (this.el.ts && this.tsRows) {
      var tsr = this.el.ts.getBoundingClientRect(),
        tt = Math.max(0, Math.min(1, (vh * 0.9 + v.top - tsr.top) / (vh * 0.6)));
      this.tsRows.forEach(function (el) {
        var i = +el.getAttribute('data-tr');
        el.style.setProperty('--d', Math.max(0, Math.min(1, (tt - i * 0.09) / 0.3)).toFixed(3));
      });
      if (this.tsStamp) {
        var sk = Math.max(0, Math.min(1, (tt - 0.78) / 0.14));
        this.tsStamp.style.setProperty('--sc', (1.8 - 0.8 * sk).toFixed(3));
        this.tsStamp.style.setProperty('--so', sk.toFixed(3));
      }
    }
    if (this.el.clubs && this.ckeys) {
      var clr = this.el.clubs.getBoundingClientRect(),
        ctt = Math.max(0, Math.min(1, (vh * 0.9 + v.top - clr.top) / (vh * 0.8)));
      var cc = function (x) {
        return Math.max(0, Math.min(1, x));
      };
      this.cbg.forEach(function (el) {
        el.style.transform = 'translate3d(' + ((ctt - 0.5) * 260 * +el.getAttribute('data-cbx')).toFixed(1) + 'px,0,0)';
      });
      this.ckeys.forEach(function (el) {
        var i = +el.getAttribute('data-ck'),
          k = cc((ctt - i * 0.1) / 0.28);
        el.style.opacity = k.toFixed(3);
        el.style.transform =
          k >= 1 ? '' : 'translate3d(0,' + ((1 - k) * -160).toFixed(1) + 'px,0) rotate(' + ((1 - k) * (i - 1) * 12).toFixed(2) + 'deg)';
        el.classList.toggle('is-pressed', ctt > 0.6 + i * 0.03 && ctt < 0.8);
      });
      this.cops.forEach(function (el) {
        var i = +el.getAttribute('data-cop');
        el.style.opacity = cc((ctt - 0.35 - i * 0.1) / 0.15).toFixed(3);
      });
      if (this.cres) {
        var kr = cc((ctt - 0.72) / 0.14);
        this.cres.style.opacity = kr.toFixed(3);
        this.cres.style.transform = 'scale(' + (0.5 + 0.5 * kr).toFixed(3) + ')';
        var lg = this.cres.querySelector('.logo');
        if (lg) lg.classList.toggle('is-pressed', ctt > 0.84 && ctt < 0.97);
      }
    }
    if (this.el.tierKeys) {
      var kr = this.el.tierKeys.getBoundingClientRect(),
        kt = Math.max(0, Math.min(1, (vh * 0.9 + v.top - kr.top) / (vh * 0.5)));
      this.el.tierKeys.style.setProperty('--t', kt.toFixed(3));
    }
    if (this.el.podium && this.rise) {
      var zr = this.el.podium.getBoundingClientRect(),
        rz = Math.max(0, Math.min(1, (vh * 0.95 + v.top - zr.top) / (vh * 0.55)));
      this.rise.forEach(function (el) {
        var k = Math.max(0, Math.min(1, (rz - +el.getAttribute('data-rise')) / 0.5));
        el.style.transform = k >= 1 ? '' : 'translate3d(0,' + ((1 - k) * 105).toFixed(1) + '%,0)';
      });
    }
    var pile = this.el.pile;
    if (pile && this.state.live && this.bodies.length) {
      var pr = pile.getBoundingClientRect();
      if (pr.bottom > v.top - 300 && pr.top < v.top + vh + 100) {
        this.step(dt / 2);
        this.step(dt / 2);
        this.renderBodies();
      }
    }
  }
  flowOff() {
    var root = this.el.root;
    this.flowOn = false;
    if (root) root.removeAttribute('data-flow');
    (this.pg || []).forEach(function (el) {
      el.style.opacity = '';
      el.style.transform = '';
      el._o = null;
    });
    if (this.el.strip) this.el.strip.style.opacity = '';
  }
  flowFx(v, vh, dt) {
    var top = v.top,
      i,
      root = this.el.root,
      pg = this.pg || [],
      secs = this.secEls || [],
      sps = this.sps || [],
      bd = this.bd;
    var live = !!root && !!bd && pg.length > 2 && vh < 2400 && root.offsetHeight > vh * 1.5;
    if (live !== !!this.flowOn) {
      if (live) {
        this.flowOn = true;
        root.setAttribute('data-flow', '1');
      } else this.flowOff();
    }
    if (live) {
      var COL = [
        [238, 243, 248],
        [14, 37, 64],
        [238, 243, 248],
        [14, 37, 64],
        [238, 243, 248],
        [140, 203, 239],
        [14, 37, 64],
        [238, 243, 248],
        [14, 37, 64],
        [43, 95, 158],
        [14, 37, 64],
      ];
      var rt = root.getBoundingClientRect().top,
        es = [1],
        c = COL[0].slice(),
        n = pg.length;
      for (i = 1; i < n; i++) {
        var t = Math.max(0, Math.min(1, (vh * 0.74 - (rt + pg[i].offsetTop - top)) / (vh * 0.46))),
          e = t * t * (3 - 2 * t),
          k = this.colOf(pg[i]);
        es[i] = e;
        c = [c[0] + (k[0] - c[0]) * e, c[1] + (k[1] - c[1]) * e, c[2] + (k[2] - c[2]) * e];
      }
      for (i = 0; i < n; i++) {
        var el = pg[i],
          a = es[i],
          b = i < n - 1 ? 1 - es[i + 1] : 1,
          o = Math.min(a, b),
          key = o.toFixed(3) + '|' + a.toFixed(3);
        if (el._o === key) continue;
        el._o = key;
        el.style.opacity = o >= 0.999 ? '' : o.toFixed(3);
        el.style.transform = a >= 0.999 && b >= 0.999 ? '' : 'translate3d(0,' + ((1 - a) * 64 - (1 - b) * 64).toFixed(1) + 'px,0)';
      }
      if (this.el.strip) this.el.strip.style.opacity = es[1] <= 0.001 ? '' : (1 - es[1]).toFixed(3);
      var fl = this.el.hzFlood ? Math.max(0, Math.min(1, parseFloat(this.el.hzFlood.style.opacity) || 0)) : 0;
      if (fl > 0) c = [c[0] + (255 - c[0]) * fl, c[1] + (255 - c[1]) * fl, c[2] + (255 - c[2]) * fl];
      var lum = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11,
        dk = lum > 150,
        mid = 1 - Math.min(1, Math.abs(lum - 150) / 100),
        tone = dk ? '14,37,64,' : '140,203,239,';
      bd.style.height = vh + 'px';
      bd.style.marginBottom = -vh + 'px';
      bd.style.backgroundColor = 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')';
      bd.style.setProperty('--gk', 'rgba(' + tone + ((dk ? 0.13 : 0.19) + mid * 0.16).toFixed(3) + ')');
      var sy = top - rt,
        H = vh + 240,
        ks = this.bdk || [],
        W = root.offsetWidth,
        WW = W + 280,
        hz = this.el.hz,
        hp = this.el.hzPin,
        sx = 0;
      if (hz && hp && hz.offsetHeight > hp.offsetHeight + 200)
        sx = Math.max(0, Math.min(hz.offsetHeight - hp.offsetHeight, sy - (hz.offsetTop - 72)));
      this.bdRect = null;
      for (i = 0; i < ks.length; i++) {
        var g = ks[i],
          f = +g.getAttribute('data-f'),
          y = +g.getAttribute('data-b') * H - (sy - sx) * f;
        y = (((y % H) + H) % H) - 120;
        var lx = (parseFloat(g.style.left) / 100) * W,
          x = lx - sx * f * 1.8;
        x = (((x % WW) + WW) % WW) - 140;
        var m = this.bdPush(g, x, y, dt || 0);
        g.style.transform =
          'translate3d(' + (x - lx + m.dx).toFixed(1) + 'px,' + (y + m.dy).toFixed(1) + 'px,0)' + (m.a ? ' rotate(' + m.a.toFixed(2) + 'deg)' : '');
      }
    }
    var act = -1;
    for (i = 0; i < secs.length; i++) if (secs[i] && secs[i].getBoundingClientRect().top <= top + vh * 0.5) act = i;
    if (act !== this.spAct) {
      this.spAct = act;
      for (i = 0; i < sps.length; i++) {
        sps[i].classList.toggle('on', i === act);
        if (i === act) sps[i].setAttribute('aria-current', 'true');
        else sps[i].removeAttribute('aria-current');
      }
    }
  }
  /* ---------- backdrop keycaps: magnetic repulsion from the pointer ----------
     Each key is a damped spring tied to its scroll position (its anchor). The pointer is a repelling pole
     with a soft, finite reach: force = A(1 - s/R)^2 for s < R, where s is the gap from the pointer to the
     key's nearest edge, so a wide key feels the pole at its edge, not only at its centre. Mass grows with
     the key's size, so big keys give way less. The force acts at that nearest edge point, so a push off
     centre also turns the key (torque = r x F) before the springs bring it back. */
  bdPush(g, x, y, dt) {
    var b = g._bp;
    if (!b) {
      var w = parseFloat(g.style.width) || 64,
        h = parseFloat(g.style.height) || 64,
        m = Math.sqrt(w * h) / 64;
      b = g._bp = { w: w, h: h, m: m, I: (m * (w * w + h * h)) / 12, dx: 0, dy: 0, vx: 0, vy: 0, a: 0, va: 0 };
    }
    if (!dt) return b;
    var R = 170, // reach of the field past a key's edge, px
      A = 9000, // field strength at contact
      W0 = 7, // spring stiffness per unit mass: k/m = W0^2 (about 1.1 Hz)
      Z = 0.5, // damping ratio, under 1 so keys overshoot a little and wobble home
      WR = 9, // the same for rotation
      ZR = 0.6,
      TQ = 0.012, // how strongly an off-centre push turns a key
      MAXD = 240,
      MAXA = 0.35; // rad
    var px = -1e4,
      py = -1e4,
      on = this.ptr && this.ptr.x >= 0 && (this.ptrType === 'mouse' || this.ptrType === 'pen');
    if (on) {
      var br = this.bdRect || (this.bdRect = this.bd.getBoundingClientRect());
      px = this.ptr.x - br.left;
      py = this.ptr.y - br.top;
    }
    var n = 2,
      h2 = dt / n;
    for (var s = 0; s < n; s++) {
      var l = x + b.dx,
        t = y + b.dy,
        cx = l + b.w / 2,
        cy = t + b.h / 2,
        nx = Math.max(l, Math.min(px, l + b.w)), // nearest point on the key to the pointer
        ny = Math.max(t, Math.min(py, t + b.h)),
        ex = nx - px,
        ey = ny - py,
        gap = Math.sqrt(ex * ex + ey * ey),
        fx = 0,
        fy = 0,
        tq = 0;
      if (gap < R) {
        if (gap < 0.5) {
          /* pointer is over the key: push straight out from its centre */
          ex = cx - px;
          ey = cy - py;
          var c = Math.sqrt(ex * ex + ey * ey) || 1;
          ex /= c;
          ey /= c;
          nx = px;
          ny = py;
        } else {
          ex /= gap;
          ey /= gap;
        }
        var q = 1 - gap / R,
          f = A * q * q;
        fx = ex * f;
        fy = ey * f;
        tq = ((nx - cx) * fy - (ny - cy) * fx) * TQ;
      }
      var k = b.m * W0 * W0,
        cd = 2 * Z * W0 * b.m;
      b.vx += ((fx - k * b.dx - cd * b.vx) / b.m) * h2;
      b.vy += ((fy - k * b.dy - cd * b.vy) / b.m) * h2;
      b.dx += b.vx * h2;
      b.dy += b.vy * h2;
      var kr = b.I * WR * WR,
        cr = 2 * ZR * WR * b.I;
      b.va += ((tq - kr * b.a - cr * b.va) / b.I) * h2;
      b.a += b.va * h2;
    }
    var d = Math.sqrt(b.dx * b.dx + b.dy * b.dy);
    if (d > MAXD) {
      b.dx *= MAXD / d;
      b.dy *= MAXD / d;
    }
    if (b.a > MAXA) (b.a = MAXA), (b.va = Math.min(b.va, 0));
    else if (b.a < -MAXA) (b.a = -MAXA), (b.va = Math.max(b.va, 0));
    /* settle to exactly zero so idle keys don't creep */
    if (Math.abs(b.dx) + Math.abs(b.dy) < 0.05 && Math.abs(b.vx) + Math.abs(b.vy) < 0.5) b.dx = b.dy = b.vx = b.vy = 0;
    if (Math.abs(b.a) < 0.0005 && Math.abs(b.va) < 0.005) b.a = b.va = 0;
    return { dx: b.dx, dy: b.dy, a: (b.a * 180) / Math.PI };
  }
  startLoop() {
    if (this.raf) return;
    var self = this;
    this.last = performance.now();
    this.sc = this.scroller();
    var tick = function (t) {
      self.raf = requestAnimationFrame(tick);
      var dt = Math.min(0.033, Math.max(0, (t - self.last) / 1000));
      self.last = t;
      self.frame(dt);
    };
    this.raf = requestAnimationFrame(tick);
  }
  stopLoop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  /* Every place the page can come to rest, top to bottom: one entry per "viewport". A block that
   fits is centred in the space under the menu bar; a taller one is stepped through a screen at a
   time; a pinned section gets one stop per beat (each organizer is its own stop). */
  viewStops() {
    var r = this.el.root,
      sc = this.scroller();
    if (!r || !sc) return null;
    var se = document.scrollingElement || document.documentElement,
      base = sc === se ? 0 : sc.getBoundingClientRect().top;
    var nav = r.querySelector('.nav'),
      navH = nav ? nav.offsetHeight : 0,
      vh = sc === se ? window.innerHeight : sc.clientHeight;
    var avail = vh - navH,
      gap = 24,
      origin = sc.scrollTop + r.getBoundingClientRect().top - base,
      max = Math.max(0, sc.scrollHeight - sc.clientHeight),
      out = [];
    var off = function (el) {
      var y = 0;
      while (el && el !== r) {
        y += el.offsetTop;
        el = el.offsetParent;
      }
      return origin + y;
    };
    var frame = function (id, a, b) {
      var h = b - a;
      if (h <= avail - gap * 2) {
        out.push({ id: id, y: a - navH - (avail - h) / 2 });
        return;
      }
      var y = a - navH - gap,
        last = b - vh + gap,
        stepv = Math.max(200, avail - gap * 2 - 60);
      for (; y < last - 60; y += stepv) out.push({ id: id, y: y });
      out.push({ id: id, y: last });
    };
    var pinned = function (id, el, pin, n) {
      if (!pin || getComputedStyle(pin).position !== 'sticky') return false;
      var tot = el.offsetHeight - pin.offsetHeight;
      if (tot < 50) return false;
      var y0 = off(el) - (parseFloat(getComputedStyle(pin).top) || 0);
      for (var k = 0; k <= n; k++) out.push({ id: id, y: y0 + (tot * k) / n });
      return true;
    };
    var secs = r.querySelectorAll('main > section'),
      self = this;
    Array.prototype.forEach.call(secs, function (el, i) {
      if (!el.offsetHeight) return;
      var id = el.id || (i === 0 ? 'top' : ''),
        top = off(el),
        cs = getComputedStyle(el);
      if (i === 0) {
        out.push({ id: 'top', y: 0 });
        if (top + el.offsetHeight - vh > 140) out.push({ id: 'top', y: top + el.offsetHeight - vh });
        return;
      }
      if (el === self.el.hz && pinned(id, el, self.el.hzPin, 3)) return;
      if (el === self.el.show && pinned(id, el, self.el.pin, 2)) return;
      var a = top + (parseFloat(cs.paddingTop) || 0),
        b = top + el.offsetHeight - (parseFloat(cs.paddingBottom) || 0);
      var rows = id === 'what' ? self.rows || [] : [];
      if (rows.length) {
        var r0 = off(rows[0]);
        frame(id, a, r0 + rows[0].offsetHeight);
        for (var k = 1; k < rows.length; k++) {
          var ry = off(rows[k]);
          frame(id, ry, ry + rows[k].offsetHeight);
        }
        return;
      }
      frame(id, a, b);
    });
    out.push({ id: 'foot', y: max });
    out.forEach(function (s) {
      s.y = Math.round(Math.min(max, Math.max(0, s.y)));
    });
    out.sort(function (p, q) {
      return p.y - q.y;
    });
    return out.filter(function (s, i) {
      return i === 0 || s.y - out[i - 1].y > 30;
    });
  }
  scrollToY(sc, y) {
    try {
      sc.scrollTo({ top: y, behavior: this.isRM() ? 'auto' : 'smooth' });
    } catch (err) {
      sc.scrollTop = y;
    }
  }
  /* Ctrl+B: press the keys, then move on by one viewport. Only the very end goes back to the top. */
  ctrlB() {
    var self = this;
    this.pressGhosts();
    ['navLogo', 'heroLogo', 'footLogo'].forEach(function (k) {
      var el = self.el[k];
      if (!el) return;
      el.classList.add('is-pressed');
      setTimeout(function () {
        el.classList.remove('is-pressed');
      }, 320);
    });
    var sc = this.scroller(),
      st = this.viewStops();
    if (!sc || !st) {
      this.jumpTo('what');
      return;
    }
    this.sc = sc;
    var now = performance.now(),
      recent = !!this.cbT && now - this.cbT < 1400 && this.cbY != null,
      cur = recent ? this.cbY : sc.scrollTop,
      next = null;
    for (var i = 0; i < st.length; i++)
      if (st[i].y > cur + 12) {
        next = st[i].y;
        break;
      }
    if (next === null) next = 0;
    this.cbT = now;
    this.cbY = next;
    var go = function () {
      self.scrollToY(sc, next);
    };
    if (recent || this.isRM()) go();
    else setTimeout(go, 180);
  }
  /* The Ctrl and B keys on screen follow the real ones, one at a time. */
  holdLogo() {
    var self = this;
    ['navLogo', 'heroLogo', 'footLogo'].forEach(function (k) {
      var el = self.el[k];
      if (!el) return;
      el.classList.toggle('hold-c', !!self.kc);
      el.classList.toggle('hold-b', !!self.kb);
    });
  }
  glide(sc, to) {
    if (this.isRM()) {
      sc.scrollTop = to;
      return;
    }
    var from = sc.scrollTop,
      t0 = performance.now(),
      dur = 950;
    if (this.glideRaf) cancelAnimationFrame(this.glideRaf);
    var self = this,
      step = function (t) {
        var u = Math.min(1, (t - t0) / dur),
          e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        sc.scrollTop = from + (to - from) * e;
        if (u < 1) self.glideRaf = requestAnimationFrame(step);
      };
    this.glideRaf = requestAnimationFrame(step);
  }
  jumpTo(id) {
    var r = this.el.root;
    if (!r) return;
    var t = r.querySelector('#' + id);
    if (!t) return;
    var sc = this.scroller(),
      st = sc ? this.viewStops() : null;
    if (sc && st) {
      var hit = st.filter(function (s) {
        return s.id === id;
      })[0];
      if (id === 'top') this.scrollToY(sc, 0);
      else if (hit) this.scrollToY(sc, hit.y);
      else if (t.scrollIntoView) t.scrollIntoView({ block: 'center', behavior: this.isRM() ? 'auto' : 'smooth' });
    }
    var h = id === 'top' ? this.el.heroLogo : t.querySelector('h2');
    if (h && h.focus) {
      try {
        h.focus({ preventScroll: true });
      } catch (err) {}
    }
  }

  renderVals() {
    var st = this.state,
      self = this,
      rm = this.isRM();
    var tracks = this.trackDefs.map(function (t, i) {
      return {
        label: t[0],
        key: i === 4 ? 'Space' : 'F' + (i + 1),
        on: i === st.track ? 'true' : 'false',
        cls: i === 4 ? 'space' : '',
        pick: function () {
          self.setState({ track: i, autoT: false });
        },
      };
    });
    var F = [1, 0.55, 0.3, 0.1, 0.1];
    var tiers = this.tierDefs.map(function (t, i) {
      return {
        name: t[0],
        price: t[1],
        line: t[2],
        on: i === st.tier ? 'true' : 'false',
        cls: i === 4 ? 'kind' : '',
        width: 'calc(var(--kmin, 220px) + (100% - var(--kmin, 220px)) * ' + F[i] + ' * var(--t, 1))',
        pick: function () {
          if (st.tier !== i) self.setState({ tier: i, memoN: st.memoN + 1 });
        },
      };
    });
    var T = this.tierDefs[st.tier];
    var q = (st.q || '').trim().toLowerCase();
    var list = this.faqDefs.filter(function (f) {
      if (st.cat !== 'All' && f[1] !== st.cat) return false;
      if (!q) return true;
      return (f[2] + ' ' + f[3] + ' ' + f[1]).toLowerCase().indexOf(q) !== -1;
    });
    var faqs = list.map(function (f) {
      var open = st.open === f[0] || (!!q && list.length <= 2);
      var num = self.faqDefs.indexOf(f) + 1,
        at = q ? f[2].toLowerCase().indexOf(q) : -1;
      return {
        cat: f[1],
        q: f[2],
        n: (num < 10 ? '0' : '') + num,
        cls: open ? 'is-open' : '',
        hit: at >= 0,
        q0: at >= 0 ? f[2].slice(0, at) : f[2],
        q1: at >= 0 ? f[2].slice(at, at + q.length) : '',
        q2: at >= 0 ? f[2].slice(at + q.length) : '',
        a: f[3],
        open: open ? 'true' : 'false',
        isOpen: open,
        sign: open ? '−' : '+',
        toggle: function () {
          self.setState({ open: st.open === f[0] ? '' : f[0] });
        },
      };
    });
    var claimed = st.claimed >= 0 ? this.briefs[st.claimed] : null;
    var prizes = this.prizeDefs.map(function (z, i) {
      var on = st.prize === i;
      return {
        rank: z[0],
        name: z[1],
        d: z[3],
        on: on ? 'true' : 'false',
        face: on ? z[4] : 'TBA',
        cls: (z[2] === 'w' ? '' : z[2]) + (on ? ' rev' : ''),
        pick: function () {
          self.setState({ prize: st.prize === i ? -1 : i });
        },
      };
    });
    return {
      stageClass: this.stageClass(),
      showPeople: this.stageMode() !== 'plain',
      people: [0, 1, 2, 3, 4].map(function (i) {
        return { i: i, cls: ['pp-a', 'pp-i', 'pp-s', 'pp-i', 'pp-m'][i] };
      }),
      rootClass: (rm ? 'rm ' : '') + (st.menu ? 'menu-open' : '') + (st.cur && !rm ? ' cur-on' : ''),
      evSlices: this.evView.slices,
      evStrips: this.evView.strips,
      evRows: this.evView.rows,
      notify: /^https?:/.test(this.props.notifyUrl || '')
        ? { href: this.props.notifyUrl, target: '_blank', rel: 'noopener' }
        : {
            href:
              this.props.notifyUrl ||
              'mailto:ctrlbuildto@gmail.com?subject=' + encodeURIComponent('Tell me when CTRL Build applications open'),
          },
      openSponsor: this.openSponsor,
      openSponsorTier: this.openSponsorTier,
      closeSponsor: this.closeSponsor,
      spBackdrop: this.spBackdrop,
      spOpen: st.sp,
      spTier: st.spTier,
      spName: st.spName,
      spCo: st.spCo,
      spMsg: st.spMsg,
      spSetTier: this.spSet('spTier'),
      spSetName: this.spSet('spName'),
      spSetCo: this.spSet('spCo'),
      spSetMsg: this.spSet('spMsg'),
      spCopy: this.spCopy,
      spCopyLabel: st.spCopied ? 'Copied' : 'Copy our address',
      spTiers: ['Not sure yet'].concat(
        this.tierDefs.map(function (t) {
          return t[0];
        }),
      ),
      spMail:
        'mailto:ctrlbuildto@gmail.com?subject=' +
        encodeURIComponent('CTRL Build sponsorship' + (st.spCo ? ': ' + st.spCo : '')) +
        '&body=' +
        encodeURIComponent(
          'Hi CTRL Build team,\n\n' +
            (st.spMsg ? st.spMsg + '\n\n' : 'We would like to talk about sponsoring CTRL Build.\n\n') +
            'Tier: ' +
            st.spTier +
            '\nCompany: ' +
            st.spCo +
            '\nName: ' +
            st.spName +
            '\n',
        ),
      pileClass: st.live ? 'live' : '',
      motionOff: rm ? 'true' : 'false',
      motionLabel: rm ? 'Motion: off' : 'Motion: on',
      menuOpen: st.menu ? 'true' : 'false',
      menuLabel: st.menu ? 'Close' : 'Menu',
      setRoot: this.setRoot,
      setHero: this.setHero,
      setPile: this.setPile,
      setDesk: this.setDesk,
      setShow: this.setShow,
      setPin: this.setPin,
      setClock: this.setClock,
      setRange: this.setRange,
      setStage: this.setStage,
      setStrip: this.setStrip,
      setCta: this.setCta,
      setNavLogo: this.setNavLogo,
      setHeroLogo: this.setHeroLogo,
      setFootLogo: this.setFootLogo,
      onKey: this.onKey,
      onTap: this.onTap,
      onNavClick: this.onNavClick,
      pressLogo: this.pressLogo,
      pressHome: this.pressHome,
      toTop: this.toTop,
      toggleMotion: this.toggleMotion,
      toggleSound: this.toggleSound,
      soundOn: st.sound ? 'true' : 'false',
      soundLabel: st.sound ? 'Sound on' : 'Sound off',
      toggleMenu: this.toggleMenu,
      closeMenu: this.closeMenu,
      onScrub: this.onScrub,
      pilePush: this.pilePush,
      keys: this.keyDefs.map(function (k, i) {
        return {
          label: k[0],
          logo: k[2] || '',
          cls: 'v-' + k[1],
          ref: self.keyRefs[i],
          down: self.keyDown[i],
          tap: self.keyTap[i],
          aria: k[3] ? k[3] + ', one of the three organizers. Toss it' : k[0] + ' key, toss it',
        };
      }),
      briefs: this.briefs.map(function (b, i) {
        return {
          sector: b.sector,
          title: b.title,
          ref: self.cardRefs[i],
          down: self.cardDown[i],
          claim: self.cardClaim[i],
          on: st.claimed === i ? 'true' : 'false',
          cta: st.claimed === i ? 'Claimed' : 'Claim',
          cls: st.claimed === i ? 'is-claimed' : '',
        };
      }),
      trackBrief: st.track < 4,
      trackOpen: st.track >= 4,
      trackI: Math.min(st.track, 3),
      hasClaim: !!claimed,
      noClaim: !claimed,
      claimTitle: claimed ? claimed.title : '',
      claimSector: claimed ? claimed.sector : '',
      sched: this.sched.map(function (s) {
        return { t: s[0], n: s[1] };
      }),
      seats: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(function (i) {
        return { i: i };
      }),
      tracks: tracks,
      trackName: this.trackDefs[st.track][0],
      trackDesc: this.trackDefs[st.track][1],
      setPodium: this.setPodium,
      podium: prizes.slice(0, 3),
      specials: prizes.slice(3),
      prizeMsg:
        st.prize >= 0 ? this.prizeDefs[st.prize][1] + ': ' + this.prizeDefs[st.prize][4] : 'All five prizes are locked until January.',
      tiers: tiers,
      tierName: T[0],
      tierPrice: T[1],
      tierLine: T[2],
      tierMail:
        'mailto:ctrlbuildto@gmail.com?subject=' +
        encodeURIComponent('CTRL Build sponsorship: ' + T[0] + ' tier') +
        '&body=' +
        encodeURIComponent(
          'Hi CTRL Build team,\n\nWe are interested in the ' + T[0] + ' tier (' + T[1] + ': ' + T[2] + ').\n\nCompany:\nContact:\n',
        ),
      setTierKeys: this.setTierKeys,
      setClubs: this.setClubs,
      setTs: this.setTs,
      setFoot: this.setFoot,
      fkeys: 'CTRL BUILD'.split('').map(function (ch, i) {
        return { ch: ch === ' ' ? '' : ch, i: i, cls: ch === ' ' ? 'gap' : '' };
      }),
      setHz: this.setHz,
      setHzFlood: this.setHzFlood,
      setHzPin: this.setHzPin,
      setHzTrack: this.setHzTrack,
      setMonName: this.setMonName,
      setMonDesc: this.setMonDesc,
      autoLabel: st.autoT && !rm ? 'autoplay: press a key' : 'you are driving',
      rceoUrl: this.props.rceoUrl || 'https://www.instagram.com/rotmanceo/',
      rcigUrl: this.props.rcigUrl || 'https://www.rotmancommerceinnovationgroup.org/',
      rcvcUrl: this.props.rcvcUrl || '#clubs',
      clubs: [
        [
          'RCEO',
          'Rotman Commerce Entrepreneurship Organization',
          '/logos/rceo.png',
          '',
          this.props.rceoUrl || 'https://www.instagram.com/rotmanceo/',
        ],
        [
          'RCIG',
          'Rotman Commerce Innovation Group',
          '/logos/rcig.png',
          'sm',
          this.props.rcigUrl || 'https://www.rotmancommerceinnovationgroup.org/',
        ],
        ['RCVC', 'Rotman Commerce Venture Capital', '/logos/rcvc.png', '', this.props.rcvcUrl || '#clubs'],
      ].map(function (c, i) {
        var ig = [self.props.rceoIg || 'https://www.instagram.com/rotmanceo/', self.props.rcigIg || c[4], self.props.rcvcIg || c[4]][i];
        var hd = ['@rotmanceo', self.props.rcigHandle || '[RCIG handle]', self.props.rcvcHandle || '[RCVC handle]'][i];
        var RR = [-3, 2.5, -1.5, 3.5],
          YY = [8, -6, 12, -2];
        return {
          pcls: i === 1 ? 'light' : '',
          letters: c[0].split('').map(function (ch, j) {
            return { ch: ch, j: j, r: RR[j % 4], y: YY[j % 4], rest: 'translateY(' + YY[j % 4] + 'px) rotate(' + RR[j % 4] + 'deg)' };
          }),
          i: i,
          n: i + 1,
          short: c[0],
          full: c[1],
          img: c[2],
          tile: c[3],
          url: c[4],
          ig: ig,
          handle: hd,
          posts: [0, 1, 2].map(function (k) {
            var list = (self.props.posts && self.props.posts[c[0].toLowerCase()]) || [],
              po = list[k] || {};
            return {
              href: po.href || ig,
              img: po.img || '',
              alt: po.alt || c[0] + ' Instagram post',
              label: k === 0 ? 'Latest post' : 'Recent post',
            };
          }),
          alt: c[0] + ' logo',
          op: i < 2 ? '+' : '=',
        };
      }),
      memoClass: st.memoN > 0 && !rm ? (st.memoN % 2 ? 'pa' : 'pb') : '',
      spine: [
        ['what', 'What it is'],
        ['challenges', 'Tracks'],
        ['prizes', 'Prizes'],
        ['schedule', 'Schedule'],
        ['sponsors', 'Sponsors'],
        ['clubs', 'Organizers'],
        ['faq', 'FAQ'],
      ].map(function (x, i) {
        return { id: x[0], href: '#' + x[0], label: x[1], n: '0' + (i + 1) };
      }),
      q: st.q,
      setQ: this.setQ,
      lucky: this.lucky,
      chips: this.cats.map(function (c) {
        return {
          label: c,
          n:
            c === 'All'
              ? self.faqDefs.length
              : self.faqDefs.filter(function (f) {
                  return f[1] === c;
                }).length,
          on: st.cat === c ? 'true' : 'false',
          pick: function () {
            self.setState({ cat: c });
          },
        };
      }),
      faqs: faqs,
      noMatch: faqs.length === 0,
      count:
        faqs.length === this.faqDefs.length
          ? 'Showing all ' + faqs.length + ' questions'
          : 'Showing ' + faqs.length + ' of ' + this.faqDefs.length + ' questions',
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div className={`cb ${v.rootClass}`} ref={v.setRoot} tabIndex={-1} onPointerDown={v.onTap} onClick={v.onNavClick}>
        <div className="backdrop" aria-hidden="true">
          <i style={{ left: '4%', width: '150px', height: '96px' }} data-f="0.1" data-b="0.08"></i>
          <i style={{ left: '22%', width: '64px', height: '64px' }} data-f="0.32" data-b="0.55"></i>
          <i style={{ left: '38%', width: '96px', height: '96px' }} data-f="0.18" data-b="0.3"></i>
          <i style={{ left: '55%', width: '44px', height: '44px' }} data-f="0.46" data-b="0.8"></i>
          <i style={{ left: '68%', width: '210px', height: '96px' }} data-f="0.14" data-b="0.62"></i>
          <i style={{ left: '84%', width: '64px', height: '64px' }} data-f="0.38" data-b="0.2"></i>
          <i style={{ left: '92%', width: '120px', height: '64px' }} data-f="0.24" data-b="0.9"></i>
          <i style={{ left: '12%', width: '44px', height: '44px' }} data-f="0.52" data-b="0.42"></i>
          <i style={{ left: '47%', width: '150px', height: '76px' }} data-f="0.08" data-b="0.98"></i>
          <i style={{ left: '75%', width: '64px', height: '64px' }} data-f="0.6" data-b="0.05"></i>
        </div>
        <div className="cur" data-cur aria-hidden="true">
          <span className="cur-key">
            <span className="cur-l" data-curl></span>
          </span>
        </div>
        {v.spOpen && (
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="spT" onClick={v.spBackdrop}>
            <form className="modal-card" action={v.spMail}>
              <p className="eye mono" aria-hidden="true">
                <kbd>Esc</kbd>Sponsor a challenge
              </p>
              <h2 id="spT" className="modal-h">
                Tell us what you have in mind.
              </h2>
              <p className="modal-p">
                This writes an email to ctrlbuildto@gmail.com and opens it in your mail app. Nothing is sent until you press send there.
              </p>
              <div className="modal-grid">
                <label className="fld">
                  <span className="mono">Your name</span>
                  <input type="text" value={v.spName} onChange={v.spSetName} autoComplete="name" autoFocus />
                </label>
                <label className="fld">
                  <span className="mono">Company</span>
                  <input type="text" value={v.spCo} onChange={v.spSetCo} autoComplete="organization" />
                </label>
                <label className="fld fld-w">
                  <span className="mono">Tier</span>
                  <select value={v.spTier} onChange={v.spSetTier}>
                    {v.spTiers.map((t: string) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="fld fld-w">
                  <span className="mono">Anything else (optional)</span>
                  <textarea
                    rows={3}
                    value={v.spMsg}
                    onChange={v.spSetMsg}
                    placeholder="The problem you would bring, questions, timing"
                  ></textarea>
                </label>
              </div>
              <div className="modal-row">
                <a className="btn btn-ink" href={v.spMail}>
                  Open the email
                </a>
                <button type="button" className="btn btn-line" onClick={v.spCopy}>
                  {v.spCopyLabel}
                </button>
                <button type="button" className="btn btn-line" onClick={v.closeSponsor}>
                  Close
                </button>
              </div>
            </form>
          </div>
        )}
        <div className="stamps" aria-hidden="true">
          <span className="stamp" data-stamp="0">
            <span>B</span>
          </span>
          <span className="stamp w2" data-stamp="1">
            <span>Ctrl</span>
          </span>
          <span className="stamp w3" data-stamp="2">
            <span>Shift</span>
          </span>
          <span className="stamp w3" data-stamp="3">
            <span>Enter</span>
          </span>
          <span className="stamp" data-stamp="4">
            <span>Esc</span>
          </span>
          <span className="stamp w2" data-stamp="5">
            <span>Tab</span>
          </span>
          <span className="stamp w5" data-stamp="6">
            <span>Space</span>
          </span>
          <span className="stamp w2" data-stamp="7">
            <span>Alt</span>
          </span>
          <span className="stamp" data-kstamp="0">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="1">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="2">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="3">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="4">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="5">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="6">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="7">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="8">
            <span></span>
          </span>
          <span className="stamp" data-kstamp="9">
            <span></span>
          </span>
        </div>
        <a className="skip" href="#what">
          Skip to what it is
        </a>

        <header className="nav">
          <div className="wrap nav-in">
            <div className="brand">
              <button type="button" className="logo-btn" ref={v.setNavLogo} onClick={v.pressHome} aria-label="CTRL Build. Back to the top">
                <span className="logo" aria-hidden="true">
                  <span className="kf kc">
                    <span>Ctrl</span>
                  </span>
                  <span className="kf kb">
                    <span>B</span>
                  </span>
                </span>
              </button>
              <a className="brand-word" href="#top">
                CTRL Build
              </a>
            </div>
            <nav className="nav-links" aria-label="Primary">
              <a className="nl" href="#what">
                What it is
              </a>
              <a className="nl" href="#challenges">
                Tracks
              </a>
              <a className="nl nl-x" href="#prizes">
                Prizes
              </a>
              <a className="nl" href="#schedule">
                Schedule
              </a>
              <a className="nl" href="#sponsors">
                Sponsors
              </a>
              <a className="nl" href="#clubs">
                Organizers
              </a>
              <a className="nl" href="#faq">
                FAQ
              </a>
              <button
                type="button"
                className="snd mono"
                aria-pressed={v.soundOn}
                aria-label="Sound effects"
                title={v.soundLabel}
                onClick={v.toggleSound}
              >
                <span>{v.soundLabel}</span>
              </button>
              <a className="btn btn-ink" {...v.notify}>
                Get notified
              </a>
            </nav>
            <button type="button" className="menu-btn" aria-expanded={v.menuOpen} aria-controls="mpanel" onClick={v.toggleMenu}>
              {v.menuLabel}
            </button>
          </div>
          <div className="mpanel" id="mpanel">
            <a className="nl" href="#what" onClick={v.closeMenu}>
              What it is
            </a>
            <a className="nl" href="#challenges" onClick={v.closeMenu}>
              Tracks
            </a>
            <a className="nl" href="#prizes" onClick={v.closeMenu}>
              Prizes
            </a>
            <a className="nl" href="#schedule" onClick={v.closeMenu}>
              Schedule
            </a>
            <a className="nl" href="#sponsors" onClick={v.closeMenu}>
              Sponsors
            </a>
            <a className="nl" href="#clubs" onClick={v.closeMenu}>
              Organizers
            </a>
            <a className="nl" href="#faq" onClick={v.closeMenu}>
              FAQ
            </a>
            <div className="row">
              <a className="btn btn-ink" {...v.notify} onClick={v.closeMenu}>
                Get notified
              </a>
              <button type="button" className="snd mono" aria-pressed={v.soundOn} aria-label="Sound effects" onClick={v.toggleSound}>
                <span>{v.soundLabel}</span>
              </button>
            </div>
          </div>
        </header>
        <nav className="spine" aria-label="Sections">
          <div className="spine-in">
            {v.spine.map((s: any, sIdx: number) => (
              <React.Fragment key={sIdx}>
                <a className="sp" href={s.href} data-sp={s.id}>
                  <span className="sp-face mono" aria-hidden="true">
                    {s.n}
                  </span>
                  <span className="sp-l mono">{s.label}</span>
                </a>
              </React.Fragment>
            ))}
          </div>
        </nav>

        <main>
          <section id="top" className="hero" ref={v.setHero} aria-labelledby="heroH">
            <div className="ghosts" aria-hidden="true">
              <div className="glayer" data-ry="0.12">
                <span className="ghost" style={{ left: '4%', top: '6%', width: '150px', height: '96px' }}></span>
                <span className="ghost hide-s" style={{ left: '46%', top: '3%', width: '96px', height: '96px' }}></span>
                <span className="ghost" style={{ left: '78%', top: '52%', width: '210px', height: '96px' }}></span>
              </div>
              <div className="glayer" data-ry="0.28">
                <span className="ghost hide-s" style={{ left: '30%', top: '46%', width: '64px', height: '64px' }}></span>
                <span className="ghost" style={{ left: '88%', top: '10%', width: '64px', height: '64px' }}></span>
                <span className="ghost hide-s" style={{ left: '45%', top: '60%', width: '120px', height: '64px' }}></span>
              </div>
              <div className="glayer" data-ry="0.48">
                <span className="ghost hide-s" style={{ left: '18%', top: '34%', width: '44px', height: '44px' }}></span>
                <span className="ghost hide-s" style={{ left: '70%', top: '70%', width: '44px', height: '44px' }}></span>
              </div>
            </div>
            <div className="wrap hero-grid">
              <div className="hero-head">
                <h1 id="heroH" className="hero-h1">
                  <span className="vh">CTRL Build: </span>
                  <span className="l1" data-rx="-0.1">
                    Build it.
                  </span>
                  <span className="l2" data-rx="0.07">
                    Pitch it.
                  </span>
                </h1>
                <p className="boldly">
                  Build <b>boldly.</b>
                </p>
              </div>
              <div className="hero-logo" data-ry="-0.08">
                <button
                  type="button"
                  className="logo-btn"
                  ref={v.setHeroLogo}
                  onClick={v.pressLogo}
                  aria-keyshortcuts="Control+B"
                  aria-label="CTRL Build logo. Press it, or press Control B, to move to the next section"
                >
                  <span className="logo" aria-hidden="true">
                    <span className="kf kc">
                      <span>Ctrl</span>
                    </span>
                    <span className="kf kb">
                      <span>B</span>
                    </span>
                  </span>
                </button>
                <p className="hint mono">
                  Press <kbd>Ctrl</kbd> + <kbd>B</kbd>. Then press it again.
                </p>
              </div>
              <div className="hero-copy">
                <p>
                  A one-day commerce hackathon in Toronto. Grab 2 or 3 friends, pick a real company problem, build a working prototype and
                  pitch it to investors before dinner. No code required. Free, and we feed you twice.
                </p>
                <div className="ctas">
                  <a className="btn btn-ink" {...v.notify}>
                    Get notified in January
                  </a>
                  <button type="button" className="btn btn-line" onClick={v.openSponsor}>
                    Sponsor a challenge
                  </button>
                </div>
              </div>
            </div>
            <div
              className={`pile ${v.pileClass}`}
              ref={v.setPile}
              onPointerMove={v.pilePush}
              aria-label="Loose keycaps to play with"
              role="group"
            >
              {v.keys.map((k: any, kIdx: number) => (
                <React.Fragment key={kIdx}>
                  <button type="button" className={`pk ${k.cls}`} ref={k.ref} onPointerDown={k.down} onClick={k.tap} aria-label={k.aria}>
                    <span className="pk-face">
                      {k.logo && <img className="pk-logo" src={k.logo} alt="" draggable={false} />}
                      {k.label}
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
          </section>

          <div className="strip" ref={v.setStrip}>
            <div className="strip-track" data-strip="1">
              <p className="strip-g">
                <span>Toronto</span>
                <i></i>
                <span>February 2027</span>
                <i></i>
                <span>10:00 to 20:00</span>
                <i></i>
                <span>Free</span>
                <i></i>
                <span>Lunch and dinner on us</span>
                <i></i>
                <span>150 to 200 students</span>
                <i></i>
                <span>Teams of 3 or 4</span>
                <i></i>
                <span>No code required</span>
                <i></i>
                <span>Applications open in January</span>
                <i></i>
              </p>
              <p className="strip-g" aria-hidden="true">
                <span>Toronto</span>
                <i></i>
                <span>February 2027</span>
                <i></i>
                <span>10:00 to 20:00</span>
                <i></i>
                <span>Free</span>
                <i></i>
                <span>Lunch and dinner on us</span>
                <i></i>
                <span>150 to 200 students</span>
                <i></i>
                <span>Teams of 3 or 4</span>
                <i></i>
                <span>No code required</span>
                <i></i>
                <span>Applications open in January</span>
                <i></i>
              </p>
            </div>
          </div>

          <section id="what" className="sec dk" aria-labelledby="whatH">
            <div className="wrap">
              <div className="what-head">
                <p className="eye mono" aria-hidden="true">
                  <kbd>01</kbd>What it is
                </p>
                <h2 id="whatH" className="h2" tabIndex={-1}>
                  Not another case comp.
                </h2>
                <p className="lede">
                  CTRL Build is a one-day hackathon for commerce-minded students, run by three Rotman Commerce clubs. Case comps end at the
                  slide. Here, the slide is where you start.
                </p>
              </div>
              <ol>
                <li className="cc-row">
                  <div className="cc-swap">
                    <span className="cc-old">
                      <s className="cc-x">A slide deck</s>
                      <span className="vh"> becomes</span>
                    </span>
                    <span className="cc-new">
                      <b>A working prototype</b>
                    </span>
                  </div>
                  <span className="cc-op" aria-hidden="true">
                    <span className="logo logo--dk">
                      <span className="kf kc">
                        <span>Ctrl</span>
                      </span>
                      <span className="kf kb">
                        <span>B</span>
                      </span>
                    </span>
                  </span>
                  <p className="cc-sub">Something people can actually click through by 16:00.</p>
                </li>
                <li className="cc-row">
                  <div className="cc-swap">
                    <span className="cc-old">
                      <s className="cc-x">Technical complexity</s>
                      <span className="vh"> becomes</span>
                    </span>
                    <span className="cc-new">
                      <b>Commercial viability</b>
                    </span>
                  </div>
                  <span className="cc-op" aria-hidden="true">
                    <span className="logo logo--dk">
                      <span className="kf kc">
                        <span>Ctrl</span>
                      </span>
                      <span className="kf kb">
                        <span>B</span>
                      </span>
                    </span>
                  </span>
                  <p className="cc-sub">Nobody's scoring how hard it was to build. They're asking whether anyone would pay for it.</p>
                </li>
                <li className="cc-row">
                  <div className="cc-swap">
                    <span className="cc-old">
                      <s className="cc-x">An audience</s>
                      <span className="vh"> becomes</span>
                    </span>
                    <span className="cc-new">
                      <b>Investors in the room</b>
                    </span>
                  </div>
                  <span className="cc-op" aria-hidden="true">
                    <span className="logo logo--dk">
                      <span className="kf kc">
                        <span>Ctrl</span>
                      </span>
                      <span className="kf kb">
                        <span>B</span>
                      </span>
                    </span>
                  </span>
                  <p className="cc-sub">The people watching your demo are the people who write cheques.</p>
                </li>
              </ol>
            </div>
          </section>

          <section id="challenges" className="sec" aria-labelledby="chH">
            <span id="tracks" aria-hidden="true"></span>
            <div className="wrap">
              <div className="board-head">
                <p className="eye mono" aria-hidden="true">
                  <kbd>02</kbd>Tracks
                </p>
                <h2 id="chH" className="h2">
                  Pick a lane.
                  <br />
                  Pick a problem.
                </h2>
                <p className="lede">
                  Five tracks, each with a sample brief so you can see the flavour. The real briefs come from partner companies. Press a
                  track, then claim its brief for your team's desk.
                </p>
              </div>
              <div className="ct">
                <div className="mon" aria-hidden="true">
                  <div className="mon-top mono">
                    <i></i>
                    <i></i>
                    <i></i>
                    <span>ctrl-build ~ tracks</span>
                    <span className="mon-auto">{v.autoLabel}</span>
                  </div>
                  <p className="mon-l1 mono">
                    <span className="mon-p">$ open track</span> <span className="mon-name" ref={v.setMonName}></span>
                  </p>
                  <p className="mon-l2">
                    <span ref={v.setMonDesc}></span>
                    <span className="mon-cur"></span>
                  </p>
                </div>
                <div className="ct-brief" aria-live="polite">
                  {v.trackBrief &&
                    v.briefs.map((c: any, cIdx: number) =>
                      cIdx === v.trackI ? (
                        <article key={cIdx} className={`card ct-card ${c.cls}`} ref={c.ref} onPointerDown={c.down}>
                          <div>
                            <p className="tag mono">Sample brief · {c.sector}</p>
                            <h3>{c.title}</h3>
                          </div>
                          <div className="card-foot">
                            <span className="grip mono" aria-hidden="true">
                              Drag me
                            </span>
                            <button type="button" className="btn-mini" aria-pressed={c.on} onClick={c.claim}>
                              {c.cta}
                            </button>
                          </div>
                        </article>
                      ) : null,
                    )}
                  {v.trackOpen && (
                    <article className="card ct-card card-open">
                      <div>
                        <p className="tag mono">Open slot</p>
                        <h3>Your company's problem goes here.</h3>
                      </div>
                      <div className="card-foot">
                        <span></span>
                        <button type="button" className="btn-mini" onClick={v.openSponsor}>
                          Bring us a brief
                        </button>
                      </div>
                    </article>
                  )}
                </div>
                <div className="kbd" role="group" aria-label="Tracks">
                  {v.tracks.map((t: any, tIdx: number) => (
                    <React.Fragment key={tIdx}>
                      <button type="button" className={`tk ${t.cls}`} aria-pressed={t.on} onClick={t.pick}>
                        <span className="tk-face">
                          <b>{t.label}</b>
                          <span className="mono">{t.key}</span>
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <aside className="desk" ref={v.setDesk} aria-label="Your team's desk">
                  <p className="tag mono">Your team's desk</p>
                  <div aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: '1' }}>
                    {v.hasClaim && (
                      <>
                        <div className="desk-card land">
                          <p className="tag mono">{v.claimSector}</p>
                          <h3>{v.claimTitle}</h3>
                        </div>
                        <p className="land">Good pick. On the day you get the full brief, a mentor, and until 16:00 to build it.</p>
                      </>
                    )}
                    {v.noClaim && (
                      <>
                        <div className="slot">Drop a brief here</div>
                      </>
                    )}
                  </div>
                </aside>
              </div>
              <p className="vh" aria-live="polite">
                {v.trackName}: {v.trackDesc}
              </p>
            </div>
          </section>

          <section id="prizes" className="sec skyband" aria-labelledby="prH">
            <div className="wrap">
              <div className="board-head">
                <p className="eye mono" aria-hidden="true">
                  <kbd>03</kbd>Prizes
                </p>
                <h2 id="prH" className="h2">
                  What's on
                  <br />
                  the line.
                </h2>
                <p className="lede">
                  Five prizes. The numbers are on the term sheet, we just blacked them out until January. Hover a line if you think you're
                  sly.
                </p>
              </div>
              <div className="ts" ref={v.setTs}>
                <div className="ts-top mono">
                  <span>Term sheet</span>
                  <span>CTRL Build 2027</span>
                  <span>Draft v0.3</span>
                </div>
                <table className="ts-table">
                  <caption className="vh">Prizes. All five are announced in January.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Prize</th>
                      <th scope="col">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="ts-row" data-tr="0" style={{ '--w': '72%' } as React.CSSProperties}>
                      <th scope="row">First place</th>
                      <td>
                        <span className="rd">
                          <span className="rd-under mono">Not until January</span>
                          <span className="rd-bar"></span>
                          <span className="vh">To be announced in January</span>
                        </span>
                      </td>
                    </tr>
                    <tr className="ts-row" data-tr="1" style={{ '--w': '54%' } as React.CSSProperties}>
                      <th scope="row">Second place</th>
                      <td>
                        <span className="rd">
                          <span className="rd-under mono">Not until January</span>
                          <span className="rd-bar"></span>
                          <span className="vh">To be announced in January</span>
                        </span>
                      </td>
                    </tr>
                    <tr className="ts-row" data-tr="2" style={{ '--w': '44%' } as React.CSSProperties}>
                      <th scope="row">Third place</th>
                      <td>
                        <span className="rd">
                          <span className="rd-under mono">Not until January</span>
                          <span className="rd-bar"></span>
                          <span className="vh">To be announced in January</span>
                        </span>
                      </td>
                    </tr>
                    <tr className="ts-row" data-tr="3" style={{ '--w': '62%' } as React.CSSProperties}>
                      <th scope="row">Best sponsor solution</th>
                      <td>
                        <span className="rd">
                          <span className="rd-under mono">Not until January</span>
                          <span className="rd-bar"></span>
                          <span className="vh">To be announced in January</span>
                        </span>
                      </td>
                    </tr>
                    <tr className="ts-row" data-tr="4" style={{ '--w': '48%' } as React.CSSProperties}>
                      <th scope="row">People's choice</th>
                      <td>
                        <span className="rd">
                          <span className="rd-under mono">Not until January</span>
                          <span className="rd-bar"></span>
                          <span className="vh">To be announced in January</span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="ts-foot">
                  <span className="mono">Disclosure date</span>
                  <b>January 2027</b>
                </div>
                <div className="ts-sign">
                  <span className="mono">Signed</span>
                  <b>RCEO, RCIG, RCVC</b>
                </div>
                <span className="ts-stamp mono" aria-hidden="true">
                  Redacted
                </span>
              </div>
            </div>
          </section>

          <section id="schedule" className="show dk" ref={v.setShow} aria-labelledby="schH">
            <div className="show-pin" ref={v.setPin}>
              <div className="wrap show-grid">
                <div className="show-left">
                  <p className="eye mono" aria-hidden="true">
                    <kbd>04</kbd>Schedule
                  </p>
                  <h2 id="schH" className="h2">
                    One day,
                    <br />
                    start to pitch.
                  </h2>
                  <p className="clock" aria-hidden="true">
                    <span ref={v.setClock}></span>
                  </p>
                  <ol className="sched" aria-label="Schedule, Saturday in February 2027">
                    {v.sched.map((s: any, sIdx: number) => (
                      <React.Fragment key={sIdx}>
                        <li className="sched-row">
                          <span className="t">{s.t}</span>
                          <span>{s.n}</span>
                        </li>
                      </React.Fragment>
                    ))}
                  </ol>
                </div>
                <div>
                  <div className={`stage ${v.stageClass}`} ref={v.setStage} aria-hidden="true">
                    <div className="tube">
                      <div className="scene" data-scene="0">
                        <p className="s-tag mono">Fintech brief</p>
                        <p className="s-big">Cut sign-up drop-off for first-time investors.</p>
                        <p className="s-small">Due at 16:00. No pressure.</p>
                      </div>
                      <div className="scene" data-scene="1">
                        <div className="chat">
                          <div className="chat-top">
                            <span className="chat-dot"></span>
                            <b>#team-fintech</b>
                            <span className="mono">mentor round, 12:30</span>
                          </div>
                          <div className="chat-body">
                            <div className="msg">
                              <span className="av av-m">MR</span>
                              <div>
                                <p className="who">
                                  Mentor <span className="mono">12:31</span>
                                </p>
                                <p className="bub">Where in sign-up do people actually quit?</p>
                              </div>
                            </div>
                            <div className="msg me">
                              <span className="av av-a">JL</span>
                              <div>
                                <p className="who">
                                  Teammate <span className="mono">12:33</span>
                                </p>
                                <p className="bub">Step 3. The ID upload.</p>
                              </div>
                            </div>
                            <div className="msg">
                              <span className="av av-m">MR</span>
                              <div>
                                <p className="who">
                                  Mentor <span className="mono">12:34</span>
                                </p>
                                <p className="bub">Go ask a user, not your teammates.</p>
                              </div>
                            </div>
                            <div className="typing" aria-hidden="true">
                              <span className="av av-s">AK</span>
                              <span className="dots">
                                <i></i>
                                <i></i>
                                <i></i>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="scene" data-scene="2">
                        <p className="s-tag mono">Pitch workshop</p>
                        <div className="slides">
                          <div className="slide">
                            <b>Problem</b>
                            <i></i>
                            <i></i>
                          </div>
                          <div className="slide">
                            <b>Customer</b>
                            <i></i>
                            <i></i>
                          </div>
                          <div className="slide">
                            <b>Model</b>
                            <i></i>
                            <i></i>
                          </div>
                          <div className="slide">
                            <b>Ask</b>
                            <i></i>
                            <i></i>
                          </div>
                        </div>
                      </div>
                      <div className="scene" data-scene="3">
                        <p className="s-tag mono">Working prototype, shipped 16:00</p>
                        <div className="proto">
                          <p className="s-tag mono">Step 2 of 3</p>
                          <div className="bar">
                            <i></i>
                          </div>
                          <p className="pt">How much do you want to start with?</p>
                          <p className="fld">$50 a month</p>
                          <p className="go">Continue</p>
                        </div>
                      </div>
                      <div className="scene" data-scene="4">
                        <p className="s-tag mono">Demo Day</p>
                        <div className="seats-wrap">
                          <div className="screen">
                            <span></span>
                          </div>
                          <div className="seats">
                            {v.seats.map((x: any, xIdx: number) => (
                              <React.Fragment key={xIdx}>
                                <i className="seat"></i>
                              </React.Fragment>
                            ))}
                          </div>
                          <p className="s-small">Investors in the room</p>
                        </div>
                      </div>
                      <div className="scene" data-scene="5">
                        <p className="s-tag mono">Closing bell</p>
                        <div className="pod">
                          <div className="p2">2nd</div>
                          <div className="p1">1st</div>
                          <div className="p3">3rd</div>
                        </div>
                        <p className="s-small">Prizes announced in January.</p>
                      </div>
                      {v.showPeople && (
                        <>
                          <span className="ground-line"></span>
                          {v.people.map((m: any, mIdx: number) => (
                            <React.Fragment key={mIdx}>
                              <span className={`ppl ${m.cls}`} data-who={m.i}>
                                <i className="hd"></i>
                                <i className="bd"></i>
                                <i className="lg l"></i>
                                <i className="lg r"></i>
                              </span>
                            </React.Fragment>
                          ))}
                        </>
                      )}
                    </div>
                    <div className="scene scene-out" data-scene="6">
                      <span className="logo logo--dk" data-lo="logo">
                        <span className="kf kc">
                          <span>Ctrl</span>
                        </span>
                        <span className="kf kb">
                          <span>B</span>
                        </span>
                      </span>
                      <p className="lo-h" data-lo="h">
                        Lights out.
                      </p>
                      <p className="lo-t" data-lo="t">
                        You built a company today. Mostly.
                      </p>
                      <p className="lo-m mono" data-lo="m">
                        Applications open in January
                      </p>
                    </div>
                  </div>
                  <div className="scrub">
                    <label htmlFor="scrub" className="vh">
                      Scrub through the day
                    </label>
                    <input id="scrub" type="range" min="0" max="680" step="5" ref={v.setRange} onChange={v.onScrub} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="sponsors" className="sec dk" aria-labelledby="spH">
            <div className="wrap">
              <div className="board-head">
                <p className="eye mono" aria-hidden="true">
                  <kbd>05</kbd>Sponsors
                </p>
                <h2 id="spH" className="h2">
                  Put your problem
                  <br />
                  on the board.
                </h2>
                <p className="lede">
                  150 to 200 students, one day, building on briefs like yours. Five ways in. Pick one and we'll work out the rest together.
                </p>
              </div>
              <div className="spn">
                <div className="tierkeys" ref={v.setTierKeys} role="radiogroup" aria-label="Sponsor tiers">
                  {v.tiers.map((t: any, tIdx: number) => (
                    <React.Fragment key={tIdx}>
                      <button
                        type="button"
                        className={`tkey ${t.cls}`}
                        role="radio"
                        aria-checked={t.on}
                        onClick={t.pick}
                        style={{ width: t.width }}
                      >
                        <span className="tkey-face">
                          <b>{t.name}</b>
                          <span className="mono">{t.price}</span>
                        </span>
                      </button>
                    </React.Fragment>
                  ))}
                  <p className="tk-note mono">Bigger key, bigger seat at the table.</p>
                </div>
                <aside className="memo-wrap" aria-label="Your sponsorship receipt">
                  <div className={`rcpt ${v.memoClass}`} aria-live="polite">
                    <p className="rc-c rc-h">CTRL BUILD 2027</p>
                    <p className="rc-c rc-m">Toronto · February 2027</p>
                    <div className="rc-line">
                      <span>{v.tierName} sponsorship</span>
                      <span>{v.tierPrice}</span>
                    </div>
                    <p className="rc-sub">{v.tierLine}</p>
                    <div className="rc-line rc-tot">
                      <span>Total</span>
                      <span>{v.tierPrice}</span>
                    </div>
                    <p className="rc-c rc-m">Thanks for backing builders.</p>
                  </div>
                  <button type="button" className="btn btn-ink" onClick={v.openSponsorTier}>
                    Send us this receipt
                  </button>
                  <p className="memo-foot">Want something custom? Same inbox.</p>
                </aside>
              </div>
            </div>
          </section>

          <section id="clubs" className="hz dk" ref={v.setHz} aria-labelledby="clH">
            <div className="hz-pin" ref={v.setHzPin}>
              <div className="hz-flood" ref={v.setHzFlood} aria-hidden="true"></div>
              <div className="hz-track" ref={v.setHzTrack}>
                <div className="hz-panel hz-intro">
                  <div className="wrap hz-in">
                    <p className="eye mono" aria-hidden="true">
                      <kbd>06</kbd>Organizers
                    </p>
                    <h2 id="clH" className="h2">
                      Meet the people
                      <br />
                      behind it.
                    </h2>
                    <p className="lede">CTRL Build is run by three Rotman Commerce student clubs. Here they are, one at a time.</p>
                    <p className="hz-hint mono" aria-hidden="true">
                      Keep scrolling. This bit goes sideways.
                    </p>
                  </div>
                </div>
                {v.clubs.map((c: any, cIdx: number) => (
                  <React.Fragment key={cIdx}>
                    <article className={`hz-panel hz-club ${c.pcls}`} data-hp={c.n} aria-label={c.full}>
                      <p className="hz-ghost" aria-hidden="true">
                        {c.letters.map((l: any, lIdx: number) => (
                          <React.Fragment key={lIdx}>
                            <span className="hz-lt" data-r={l.r} data-y={l.y} data-j={l.j} style={{ transform: l.rest }}>
                              {l.ch}
                            </span>
                          </React.Fragment>
                        ))}
                      </p>
                      <div className="wrap hz-club-in">
                        <div className="hz-left">
                          <a className={`hz-logo ${c.tile}`} href={c.url} target="_blank" rel="noopener">
                            <img src={c.img} alt={`${c.alt}, visit ${c.short} (opens in a new tab)`} />
                          </a>
                          <div className="hz-name">
                            <h3>{c.short}</h3>
                            <p>{c.full}</p>
                            <a className="btn btn-line hz-visit" href={c.url} target="_blank" rel="noopener">
                              <span>Visit {c.short}</span>
                              <span className="vh"> (opens in a new tab)</span>
                            </a>
                          </div>
                        </div>
                        <div className="hz-right">
                          <p className="mono hz-feed">Latest on Instagram · {c.handle}</p>
                          <div className="posts">
                            {c.posts.map((po: any, poIdx: number) => (
                              <a className={`post ${po.img ? 'has-img' : ''}`} href={po.href} target="_blank" rel="noopener" key={poIdx}>
                                {po.img && <img src={po.img} alt={po.alt} loading="lazy" />}
                                {po.img && <span className="post-go mono">View post</span>}
                                {!po.img && <span className="post-ph mono">{po.label}</span>}
                                <span className="vh"> on {c.short} Instagram, opens in a new tab</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          <section id="events" className="sec ev ph-monitor lg-colour mon-curved" aria-labelledby="evH">
            <div className="wrap">
              <div className="ev-head">
                <p className="eye mono" aria-hidden="true">
                  <kbd>PgUp</kbd>Before CTRL Build
                </p>
                <h2 id="evH" className="h2" tabIndex={-1}>
                  We've filled rooms before.
                </h2>
                <p className="lede">
                  CTRL Build is new. The clubs running it are not. These are the companies that have shown up for RCEO, RCIG and RCVC, and
                  the nights they came to.
                </p>
              </div>
            </div>
            <div className="cmon st-v" data-cmon>
              <div className="cmon-3d">
                {v.evSlices.map((c, i) => (
                  <i key={i} className={c} data-cs />
                ))}
                <div className="cmon-strips" data-cst>
                  {v.evStrips.map((row, r) => (
                    <div className="sp-strip" key={r}>
                      <div className="sp-track" data-spt={r ? '1' : '-1'} data-spv="22">
                        {row.concat(row).map((ph, i) => (
                          <figure
                            key={i}
                            className={i < row.length ? 'ph' : 'ph sp-dup'}
                            style={{ '--ar': ph.ar }}
                            aria-hidden={i < row.length ? undefined : true}
                          >
                            <img src={ph.src} alt={i < row.length ? ph.alt : ''} />
                            <figcaption className="mono">{ph.tag}</figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <span className="cmon-chin" data-cchin aria-hidden="true">
                  CTRL BUILD
                </span>
              </div>
            </div>
            <div className="cstand cst-v" aria-hidden="true">
              <i className="n" />
              <i className="a" />
              <i className="b" />
            </div>
            <div className="wrap">
              <p className="ev-note mono">Press a key to see who it is. Your own keyboard works too.</p>
            </div>
            <div className="kb-wrap" data-kbw>
              <div className="kb-stage" data-kbs>
                <div className="spboard" data-kb>
                  {v.evRows.map((row, r) => (
                    <div className="kb-row" key={r}>
                      {r === 4 && (
                        <>
                          <span className="kk kk-brand" style={{ '--u': 1.5 }} data-code="ControlLeft" aria-hidden="true">
                            <span className="kcap">Ctrl</span>
                          </span>
                          <span className="kk kk-brand b" style={{ '--u': 1.5 }} data-code="AltLeft" aria-hidden="true">
                            <span className="kcap">B</span>
                          </span>
                          <button
                            type="button"
                            className="kk kk-space"
                            style={{ '--u': 8.5 }}
                            data-code="Space"
                            onClick={v.openSponsor}
                            data-tip="Sponsor a challenge"
                          >
                            <span className="kcap">Your logo here</span>
                          </button>
                        </>
                      )}
                      {row.map((k) => (
                        <button
                          key={k.i}
                          type="button"
                          className={k.cls}
                          style={{ '--u': k.u }}
                          data-kk={k.i}
                          data-code={k.code}
                          data-tip={k.name}
                          aria-label={k.name}
                        >
                          <span className="kcap">
                            <img className="kcl" src={k.src} alt="" loading="lazy" />
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="kb-hint mono" data-kbh aria-live="polite">
                  Hold Esc to leave the keyboard
                </p>
              </div>
              <div className="kb-pop" data-kbp role="dialog" aria-label="Sponsor">
                <button type="button" className="kb-x" data-kbx aria-label="Close">
                  Esc
                </button>
                <div className="kb-logo">
                  <img data-kbi alt="" />
                </div>
                <p className="kb-club mono" data-kbc />
                <h3 className="kb-name" data-kbn />
                <a className="btn kb-link" data-kbl target="_blank" rel="noopener">
                  Open site
                </a>
                <p className="kb-none">No site on file yet.</p>
              </div>
            </div>
          </section>

          <section id="faq" className="sec" aria-labelledby="faqH">
            <div className="wrap faq-grid">
              <div className="faq-tools">
                <p className="eye mono" aria-hidden="true">
                  <kbd>07</kbd>FAQ
                </p>
                <h2 id="faqH" className="h2">
                  Questions,
                  <br />
                  answered.
                </h2>
                <label htmlFor="faqSearch">Search the FAQ</label>
                <div className="ask">
                  <span className="ask-k" aria-hidden="true">
                    ?
                  </span>
                  <input
                    id="faqSearch"
                    className="search"
                    type="search"
                    value={v.q}
                    onChange={v.setQ}
                    placeholder="Try: code, team, food"
                    autoComplete="off"
                  />
                </div>
                <div className="chips" role="group" aria-label="Filter questions by topic">
                  {v.chips.map((c: any, cIdx: number) => (
                    <React.Fragment key={cIdx}>
                      <button type="button" className="chip" aria-pressed={c.on} onClick={c.pick}>
                        {c.label}
                        <i aria-hidden="true">{c.n}</i>
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <button type="button" className="lucky" onClick={v.lucky}>
                  <span className="mono" aria-hidden="true">
                    Tab
                  </span>
                  <span>Pick one for me</span>
                </button>
                <p className="count" aria-live="polite">
                  {v.count}
                </p>
              </div>
              <div className="qa-list">
                {v.faqs.map((f: any, fIdx: number) => (
                  <React.Fragment key={fIdx}>
                    <div className={`qa ${f.cls}`}>
                      <h3 style={{ margin: '0', fontSize: 'inherit' }}>
                        <button type="button" aria-expanded={f.open} onClick={f.toggle}>
                          <span className="num" aria-hidden="true">
                            {f.n}
                          </span>
                          <span className="qt">
                            <span className="cat">{f.cat}</span>
                            {f.q0}
                            {f.hit && (
                              <>
                                <mark>{f.q1}</mark>
                              </>
                            )}
                            {f.q2}
                          </span>
                          <span className="sign" aria-hidden="true">
                            {f.sign}
                          </span>
                        </button>
                      </h3>
                      {f.isOpen && (
                        <>
                          <div className="qa-a">
                            <b aria-hidden="true">A:</b>
                            <p>{f.a}</p>
                          </div>
                        </>
                      )}
                    </div>
                  </React.Fragment>
                ))}
                {v.noMatch && (
                  <>
                    <p className="qa-none">
                      Nothing matches that. Try fewer words, or email <a href="mailto:ctrlbuildto@gmail.com">ctrlbuildto@gmail.com</a>.
                    </p>
                  </>
                )}
              </div>
            </div>
          </section>

          <section id="notify" className="sec cta on-acc" ref={v.setCta} aria-labelledby="ctaH">
            <div className="wrap">
              <h2 id="ctaH" className="cta-h">
                <span className="c1" data-cx="-1">
                  Stop scrolling.
                </span>
                <span className="c2" data-cx="1">
                  Start building.
                </span>
              </h2>
              <div className="cta-row">
                <p>Applications open in January. Leave your name and email and we'll tell you the day they do.</p>
                <div className="ctas">
                  <a className="enter" {...v.notify}>
                    <span className="mono">Enter</span>
                    <b>Get notified</b>
                  </a>
                </div>
              </div>
              <p style={{ marginTop: '28px' }}>
                <button type="button" className="btn btn-line" onClick={v.openSponsor}>
                  Sponsor a challenge instead
                </button>
              </p>
            </div>
          </section>
        </main>

        <footer className="foot dk" ref={v.setFoot}>
          <div className="wrap">
            <div className="foot-top">
              <div className="ft-col ft-big">
                <p className="ft-k mono">Got a question?</p>
                <a className="mail" href="mailto:ctrlbuildto@gmail.com">
                  ctrlbuildto@gmail.com
                </a>
                <p>Students, sponsors, mentors: same inbox. We answer faster than you'd think.</p>
              </div>
              <nav className="ft-col" aria-label="Footer">
                <p className="ft-k mono">Jump to</p>
                <ul className="ft-links">
                  <li>
                    <a href="#what">What it is</a>
                  </li>
                  <li>
                    <a href="#challenges">Tracks</a>
                  </li>
                  <li>
                    <a href="#prizes">Prizes</a>
                  </li>
                  <li>
                    <a href="#schedule">Schedule</a>
                  </li>
                  <li>
                    <a href="#sponsors">Sponsors</a>
                  </li>
                  <li>
                    <a href="#clubs">Organizers</a>
                  </li>
                  <li>
                    <a href="#faq">FAQ</a>
                  </li>
                </ul>
              </nav>
              <div className="ft-col">
                <p className="ft-k mono">Run by</p>
                <div className="foot-logos">
                  <a href={v.rceoUrl} target="_blank" rel="noopener">
                    <img src="/logos/rceo.png" alt="RCEO (opens in a new tab)" />
                  </a>
                  <a href={v.rcigUrl} target="_blank" rel="noopener" className="tile">
                    <img src="/logos/rcig.png" alt="RCIG (opens in a new tab)" />
                  </a>
                  <a href={v.rcvcUrl} target="_blank" rel="noopener">
                    <img src="/logos/rcvc.png" alt="RCVC (opens in a new tab)" />
                  </a>
                </div>
              </div>
            </div>
            <p className="vh">CTRL Build</p>
            <div className="fkeys" aria-hidden="true">
              {v.fkeys.map((f: any, fIdx: number) => (
                <React.Fragment key={fIdx}>
                  <span className={`fk ${f.cls}`} data-fk={f.i}>
                    <span className="fk-face">
                      <span className="fk-l">{f.ch}</span>
                    </span>
                  </span>
                </React.Fragment>
              ))}
            </div>
            <div className="foot-bot">
              <button
                type="button"
                className="logo-btn"
                ref={v.setFootLogo}
                onClick={v.pressLogo}
                aria-keyshortcuts="Control+B"
                aria-label="CTRL Build. Press it, or press Control B, to move on. At the end it goes back to the top"
              >
                <span className="logo logo--dk" aria-hidden="true">
                  <span className="kf kc">
                    <span>Ctrl</span>
                  </span>
                  <span className="kf kb">
                    <span>B</span>
                  </span>
                </span>
              </button>
              <span className="mono ft-meta">Toronto · February 2027 · 10:00 to 20:00 · Free</span>
              <span className="mono ft-meta">Ctrl + B anywhere. You know you want to.</span>
              <button type="button" className="home-key" onClick={v.toTop}>
                <span className="mono">Home</span>
                <b>Back to top</b>
              </button>
            </div>
          </div>
        </footer>
      </div>
    );
  }
}
