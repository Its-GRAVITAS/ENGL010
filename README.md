# ENGL010 Study

Studying for KFUPM's ENGL010 shouldn't mean flipping through two books and scattered notes. This site brings all the course vocabulary and grammar together in one place: every word has its own card with the Arabic meaning and an example, and every grammar rule is explained simply in Arabic. Pick the unit you need, hide the meanings and quiz yourself, and save the tricky words to review right before the exam.

**Live site:** https://its-gravitas.github.io/ENGL010/

## What's covered
**660 vocabulary cards** from the ENGL010 vocabulary lists, Units 1–12:

| Book | Words |
|---|---|
| *Life Intermediate* | 180 words, 15 per unit |
| *Reading Explorer 3* | 480 words, 20 per unit part (1A–12B) |

**31 grammar lessons** from *Life Intermediate*, Units 1–12:

| Unit | Lessons |
|---|---|
| 1 | Present simple and present continuous · Stative verbs · Question forms: direct questions · Question forms: indirect questions |
| 2 | Present perfect simple · already, just and yet · Present perfect simple and past simple |
| 3 | Past simple and past continuous · Past perfect simple |
| 4 | Predictions: will, may, might · Future forms |
| 5 | Modal verbs (1): obligation, permission, advice · First conditional · when, as soon as, unless, until, before |
| 6 | Purpose: to, for, so that · Certainty and possibility |
| 7 | used to, would and past simple · Comparison: adverbs · Comparison: patterns |
| 8 | Verb patterns: -ing form and to + infinitive · Present perfect simple and continuous · How long ... ? |
| 9 | Passives · Articles: a / an, the, no article · Quantifiers |
| 10 | Second conditional · Defining relative clauses |
| 11 | Reported speech · Reporting verbs |
| 12 | Third conditional · should have and could have |

Words, parts of speech and page numbers come from the course vocabulary lists; example sentences and translations were written for study.

## Features
- **Vocabulary cards:** every word with its part of speech, page number, Arabic meaning and an example sentence.
- **Grammar lessons:** each rule explained step by step in Arabic, with how to form it, when to use it and the common mistakes.
- **Self-test:** hide the translations, guess the meaning, then tap to reveal.
- **Filters:** choose a book, a unit and a part of speech to study exactly what you need.
- **Search:** find any word or lesson in seconds.
- **Bookmarks:** mark difficult words and lessons and review only those later.
- **No sign-up:** your bookmarks are saved in your browser, and the site works well on phones.

## Project structure
```
index.html                       page structure
Assets/
  CSS/Main.css                   styles
  Images/Favicon.svg             site icon
  JS/VocabularyData.js           vocabulary cards (words, meanings, examples)
  JS/GrammarData.js              grammar lessons (explanations, forms, mistakes)
  JS/App.js                      filters, search, cards, lessons, bookmarks, self-test
  JS/VisitorCounter.js           visitor counter (visits to this site only)
```
A static site hosted on GitHub Pages, with no build step: every file is edited directly.

Made by **GRAVITAS**
