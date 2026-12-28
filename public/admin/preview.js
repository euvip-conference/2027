/* Previews of the website editor: each one imitates the website's own card (see src/components).
   Plain JavaScript, no build step. `h` and `CMS` come from Sveltia CMS. */
;(() => {
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const parts = (iso) => /^\d{4}-\d{2}-\d{2}/.test(iso || '') && iso.slice(0, 10).split('-').map(Number)
  const longDate = (iso) => { const p = parts(iso); return p ? `${p[2]} ${MONTHS[p[1] - 1]} ${p[0]}` : '' }
  const shortDate = (iso) => { const p = parts(iso); return p ? `${MONTHS[p[1] - 1].slice(0, 3)} ${String(p[2]).padStart(2, '0')}` : '' }
  const html = (markdown, inline) => ({
    dangerouslySetInnerHTML: { __html: DOMPurify.sanitize(inline ? marked.parseInline(markdown || '') : marked.parse(markdown || '')) },
  })
  const initials = (words) => words.filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase()

  /** Registers a preview: `draw` gets the values of the form and a function giving the address of a picture. */
  const preview = (name, title, draw) => {
    CMS.registerPreviewTemplate(name, ({ entry, getAsset }) => {
      const data = entry.getIn(['data'])
      const values = data && data.toJS ? data.toJS() : data || {}
      const picture = (path) => { const a = path && getAsset(path); return a ? String(a.url || a) : '' }
      return h('main', {}, h('p', { className: 'where' }, title), draw(values, picture))
    })
  }
  const photo = (src, name, round) =>
    h('div', { className: round ? 'photo round' : 'photo' }, src ? h('img', { src, alt: name }) : h('span', {}, initials(name.split(/\s+/))))

  preview('committee', 'On the Committee page', (v, picture) => {
    const name = [v.firstName, v.lastName].filter(Boolean).join(' ')
    return h('section', { className: 'member' },
      h('h2', {}, v.role || 'Role'), h('div', { className: 'bar' }),
      h('div', { className: 'card' },
        photo(picture(v.imageUrl), name, true),
        h('h3', {}, name || 'Name'), h('p', {}, v.organization), h('p', {}, v.country)))
  })

  preview('announcements', 'On the home page', (v, picture) =>
    h('section', {}, h('h2', {}, 'Announcements'), h('div', { className: 'bar' }),
      h('div', { className: 'board' },
        v.hasPartner && v.logo ? h('div', { className: 'logo' }, h('img', { src: picture(v.logo), alt: '' })) : null,
        h('div', {},
          h('strong', {}, `${shortDate(v.date)}: `), h('span', html(v.text, true)),
          v.hasPartner && v.aboutText ? h('div', { className: 'about' }, h('small', {}, v.aboutLabel || 'About'), h('p', {}, v.aboutText)) : null))))

  preview('dates', 'In the dates tables', (v) => {
    const was = (v.was || []).filter(Boolean)
    return h('table', {},
      h('thead', {}, h('tr', {}, h('th', {}, 'Event'), h('th', {}, 'Date ', h('small', {}, '(AoE)')))),
      h('tbody', {}, h('tr', {},
        h('td', {}, v.event || 'Event'),
        h('td', {}, v.date ? `${longDate(v.date)}, 23:59` : 'TBA',
          v.date && was.length ? h('span', {}, ' (', was.map((d, i) => h('span', { key: i }, i ? ', ' : '', h('s', {}, longDate(d)))), ')') : null))))
  })

  preview('speakers', 'On the Keynote Speakers page', (v, picture) =>
    h('section', { className: 'speaker' },
      h('div', { className: 'who' }, photo(picture(v.imageUrl), v.name || ''), h('h3', {}, v.name || 'Name'), h('p', {}, v.affiliation), h('p', {}, v.country)),
      h('div', { className: 'talk' },
        v.talkTitle ? h('h2', {}, v.talkTitle) : h('p', { className: 'tba' }, 'Talk title to be announced.'),
        v.talkTitle && v.talkAbstract ? h('p', {}, v.talkAbstract) : null,
        v.bio ? h('div', {}, h('h2', {}, 'Biography'), h('p', {}, v.bio)) : null)))

  preview('special-sessions', 'The page of the session', (v) => {
    const topics = (v.topics || []).filter(Boolean)
    const block = (title, ...content) => [h('h2', { key: title }, title), h('div', { key: `${title}-bar`, className: 'bar' }), ...content]
    return h('article', {}, h('h1', {}, v.title || 'Title'),
      block('Organizers', h('ul', { key: 'o', className: 'plain' }, (v.organizers || []).map((o, i) => h('li', { key: i }, h('b', {}, o && o.name), o && o.affiliation ? `, ${o.affiliation}` : '')))),
      block('Abstract', h('div', { key: 'a', ...html(v.abstract) }), topics.length ? h('ul', { key: 't' }, topics.map((t, i) => h('li', { key: i }, t))) : null),
      v.submission ? block('Submission', h('div', { key: 's', ...html(v.submission) })) : null)
  })

  const LEVELS = { hosted: 'Hosted by', platinum: 'Platinum', gold: 'Gold', silver: 'Silver', bronze: 'Bronze', partner: 'Partners' }
  preview('sponsors', 'On the Sponsors page', (v, picture) =>
    h('section', {}, h('div', { className: 'level' }, LEVELS[v.level] || 'Level'),
      h('div', { className: 'tile' }, v.logo ? h('img', { src: picture(v.logo), alt: v.name || '' }) : v.name || 'Logo')))

  CMS.registerPreviewStyle(new URL('preview.css', document.baseURI).href)
})()
