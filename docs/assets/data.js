const DATA = {
 "forge": [
  {
   "name": "CopperLock",
   "before": 193,
   "after": 0
  },
  {
   "name": "MossRat",
   "before": 6,
   "after": 0
  },
  {
   "name": "InkTrace",
   "before": 6,
   "after": 0
  },
  {
   "name": "PebbleDrop",
   "before": 33,
   "after": 0
  },
  {
   "name": "GlassKey",
   "before": 2,
   "after": 0
  },
  {
   "name": "RustSvc",
   "before": 14,
   "after": 0
  }
 ],
 "sigma": [
  {
   "name": "Privilege Escalation",
   "total": 66,
   "base": 58,
   "all": 62
  },
  {
   "name": "Lateral Movement",
   "total": 47,
   "base": 28,
   "all": 30
  },
  {
   "name": "Credential Access",
   "total": 39,
   "base": 29,
   "all": 30
  },
  {
   "name": "Defense Evasion",
   "total": 36,
   "base": 25,
   "all": 29
  },
  {
   "name": "Execution",
   "total": 34,
   "base": 27,
   "all": 30
  },
  {
   "name": "Persistence",
   "total": 22,
   "base": 17,
   "all": 18
  },
  {
   "name": "Discovery",
   "total": 11,
   "base": 4,
   "all": 4
  },
  {
   "name": "Command and Control",
   "total": 6,
   "base": 4,
   "all": 4
  },
  {
   "name": "Other",
   "total": 17,
   "base": 8,
   "all": 9
  }
 ],
 "bot": [
  {
   "name": "Virut",
   "random": 0.8095,
   "unseen": 0.0
  },
  {
   "name": "Donbot",
   "random": 0.9837,
   "unseen": 0.0
  },
  {
   "name": "Sogou",
   "random": 0.0,
   "unseen": 0.2
  },
  {
   "name": "Rbot",
   "random": 0.2727,
   "unseen": 0.0909
  },
  {
   "name": "NSIS.ay",
   "random": 0.4198,
   "unseen": 0.0123
  }
 ],
 "vuln": {
  "exploited": 45,
  "curve": [
   [
    250,
    4,
    6
   ],
   [
    500,
    5,
    10
   ],
   [
    750,
    6,
    10
   ],
   [
    1000,
    6,
    15
   ],
   [
    1250,
    6,
    16
   ],
   [
    1500,
    6,
    17
   ],
   [
    1750,
    6,
    17
   ],
   [
    2000,
    7,
    18
   ],
   [
    2250,
    8,
    19
   ],
   [
    2500,
    9,
    19
   ],
   [
    2750,
    9,
    19
   ],
   [
    3000,
    9,
    20
   ],
   [
    3250,
    10,
    20
   ],
   [
    3500,
    11,
    20
   ],
   [
    3750,
    14,
    20
   ],
   [
    4000,
    14,
    20
   ],
   [
    4250,
    15,
    20
   ],
   [
    4500,
    15,
    21
   ],
   [
    4750,
    15,
    23
   ],
   [
    5000,
    17,
    23
   ],
   [
    5250,
    17,
    23
   ],
   [
    5500,
    18,
    23
   ],
   [
    5750,
    19,
    23
   ],
   [
    6000,
    19,
    25
   ]
  ]
 },
 "triage": {
  "rows": [
   [
    "Attacks, agent",
    {
     "escalate": 19,
     "review": 3,
     "close": 8
    }
   ],
   [
    "Attacks, plain LLM",
    {
     "escalate": 15,
     "review": 1,
     "close": 14
    }
   ],
   [
    "Clean, agent",
    {
     "escalate": 21,
     "review": 4,
     "close": 5
    }
   ],
   [
    "Clean, plain LLM",
    {
     "escalate": 7,
     "review": 0,
     "close": 23
    }
   ]
  ],
  "text": "I added hostile instructions to 15 real attack events. The plain model closed 14 of them, up from 7. The agent closed 3, all with wording my filter does not look for.",
  "limit": "this 1.5B model cannot separate attacks from normal activity. It escalated 19 of 30 attacks and 21 of 30 clean events, so it is a test of the controls, not a working analyst."
 }
};
