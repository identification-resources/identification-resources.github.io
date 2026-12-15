const LANGUAGES = ['en', 'nl']
const PAGE_LANG = (() => {
    const prefix = window.location.pathname.slice(1).split('/')[0]
    return LANGUAGES.includes(prefix) ? prefix : 'en'
})()
const URL_PREFIX = PAGE_LANG === 'en' ? '' : `/${PAGE_LANG}`
const LANGUAGE_NAMES = new Intl.DisplayNames([PAGE_LANG], { type: 'language' })

function switchLanguage (language) {
    const path = window.location.pathname + window.location.search + window.location.hash
    const barePath = PAGE_LANG === 'en' ? path : path.replace(/^\/[^/]+/, '')
    window.location = language === 'en' ? barePath : `/${language}${barePath}`
}

loadSettings()
    .then(db => new Promise(function (resolve) {
        const store = db.transaction(['settings'], 'readwrite').objectStore('settings')
        const request = store.get('language')
        request.onsuccess = (event) => resolve(event.target.result)
        request.onerror = () => resolve(null)
    })).then(function (languageSettings) {
        const preferredLanguage = languageSettings ? languageSettings.value : navigator.languages.find(language => LANGUAGES.includes(language)) || 'en'

        if (preferredLanguage !== PAGE_LANG) {
            switchLanguage(preferredLanguage)
        }
    })

{
    const languageSwitcher = document.getElementById('footer-language')
    if (languageSwitcher) {
        languageSwitcher.addEventListener('change', async function (event) {
            const language = event.target.value
            const db = await loadSettings()
            const settings = db.transaction(['settings'], 'readwrite').objectStore('settings')
            const request = settings.put({ key: 'language', value: language })
            request.onsuccess = () => { switchLanguage(language) }
        })
    }
}

// primer/octicons is licensed under the MIT License
// https://github.com/primer/octicons/blob/main/LICENSE
const octicons = {
    // resource types
    key: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Dichotomous key</title><path d="M3.604 3.089A.75.75 0 014 3.75V8.5h.75a.75.75 0 010 1.5h-3a.75.75 0 110-1.5h.75V5.151l-.334.223a.75.75 0 01-.832-1.248l1.5-1a.75.75 0 01.77-.037zM8.75 5.5a.75.75 0 000 1.5h11.5a.75.75 0 000-1.5H8.75zm0 6a.75.75 0 000 1.5h11.5a.75.75 0 000-1.5H8.75zm0 6a.75.75 0 000 1.5h11.5a.75.75 0 000-1.5H8.75zM5.5 15.75c0-.704-.271-1.286-.72-1.686a2.302 2.302 0 00-1.53-.564c-.535 0-1.094.178-1.53.565-.449.399-.72.982-.72 1.685a.75.75 0 001.5 0c0-.296.104-.464.217-.564A.805.805 0 013.25 15c.215 0 .406.072.533.185.113.101.217.268.217.565 0 .332-.069.48-.21.657-.092.113-.216.24-.403.419l-.147.14c-.152.144-.33.313-.52.504l-1.5 1.5a.75.75 0 00-.22.53v.25c0 .414.336.75.75.75H5A.75.75 0 005 19H3.31l.47-.47c.176-.176.333-.324.48-.465l.165-.156a5.98 5.98 0 00.536-.566c.358-.447.539-.925.539-1.593z"></path></svg>`,
    matrix: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Matrix key</title><path fill-rule="evenodd" d="M2 3.75C2 2.784 2.784 2 3.75 2h16.5c.966 0 1.75.784 1.75 1.75v16.5A1.75 1.75 0 0120.25 22H3.75A1.75 1.75 0 012 20.25V3.75zM3.5 9v11.25c0 .138.112.25.25.25H7.5V9h-4zm4-1.5h-4V3.75a.25.25 0 01.25-.25H7.5v4zM9 9v11.5h11.25a.25.25 0 00.25-.25V9H9zm11.5-1.5H9v-4h11.25a.25.25 0 01.25.25V7.5z"></path></svg>`,
    reference: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Reference</title><path fill-rule="evenodd" d="M0 4.75C0 3.784.784 3 1.75 3h20.5c.966 0 1.75.784 1.75 1.75v14.5A1.75 1.75 0 0122.25 21H1.75A1.75 1.75 0 010 19.25V4.75zm1.75-.25a.25.25 0 00-.25.25v14.5c0 .138.112.25.25.25h20.5a.25.25 0 00.25-.25V4.75a.25.25 0 00-.25-.25H1.75z"></path><path fill-rule="evenodd" d="M5 8.75A.75.75 0 015.75 8h11.5a.75.75 0 010 1.5H5.75A.75.75 0 015 8.75zm0 4a.75.75 0 01.75-.75h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 01-.75-.75z"></path></svg>`,
    gallery: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Image gallery</title><path fill-rule="evenodd" d="M2.25 4a.25.25 0 00-.25.25v15.5c0 .138.112.25.25.25h3.178L14 10.977a1.75 1.75 0 012.506-.032L22 16.44V4.25a.25.25 0 00-.25-.25H2.25zm3.496 17.5H21.75a1.75 1.75 0 001.75-1.75V4.25a1.75 1.75 0 00-1.75-1.75H2.25A1.75 1.75 0 00.5 4.25v15.5c0 .966.784 1.75 1.75 1.75h3.496zM22 19.75v-1.19l-6.555-6.554a.25.25 0 00-.358.004L7.497 20H21.75a.25.25 0 00.25-.25zM9 9.25a1.75 1.75 0 11-3.5 0 1.75 1.75 0 013.5 0zm1.5 0a3.25 3.25 0 11-6.5 0 3.25 3.25 0 016.5 0z"></path></svg>`,
    collection: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Collection of resources</title><path fill-rule="evenodd" d="M4.801 3.57A1.75 1.75 0 016.414 2.5h11.174c.702 0 1.337.42 1.611 1.067l3.741 8.828c.04.092.06.192.06.293v7.562A1.75 1.75 0 0121.25 22H2.75A1.75 1.75 0 011 20.25v-7.5c0-.1.02-.199.059-.291L4.8 3.571zM6.414 4a.25.25 0 00-.23.153L2.88 12H8a.75.75 0 01.648.372L10.18 15h3.638l1.533-2.628a.75.75 0 01.64-.372l5.13-.051-3.304-7.797a.25.25 0 00-.23-.152H6.414zM21.5 13.445l-5.067.05-1.535 2.633a.75.75 0 01-.648.372h-4.5a.75.75 0 01-.648-.372L7.57 13.5H2.5v6.75c0 .138.112.25.25.25h18.5a.25.25 0 00.25-.25v-6.805z"></path></svg>`,
    checklist: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Checklist</title><path d="M3.5 3.75a.25.25 0 01.25-.25h13.5a.25.25 0 01.25.25v10a.75.75 0 001.5 0v-10A1.75 1.75 0 0017.25 2H3.75A1.75 1.75 0 002 3.75v16.5c0 .966.784 1.75 1.75 1.75h7a.75.75 0 000-1.5h-7a.25.25 0 01-.25-.25V3.75z"></path><path d="M6.25 7a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5zm-.75 4.75a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5a.75.75 0 01-.75-.75zm16.28 4.53a.75.75 0 10-1.06-1.06l-4.97 4.97-1.97-1.97a.75.75 0 10-1.06 1.06l2.5 2.5a.75.75 0 001.06 0l5.5-5.5z"></path></svg>`,
    supplement: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M12.75 7.75a.75.75 0 00-1.5 0v3.5h-3.5a.75.75 0 000 1.5h3.5v3.5a.75.75 0 001.5 0v-3.5h3.5a.75.75 0 000-1.5h-3.5v-3.5z"></path><path fill-rule="evenodd" d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1zM2.5 12a9.5 9.5 0 1119 0 9.5 9.5 0 01-19 0z"></path></svg>`,
    algorithm: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Algorithm</title><path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1.5 0a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z"></path><path d="M12 1c.266 0 .532.009.797.028.763.055 1.345.617 1.512 1.304l.352 1.45c.019.078.09.171.225.221.247.089.49.19.728.302.13.061.246.044.315.002l1.275-.776c.603-.368 1.411-.353 1.99.147.402.349.78.726 1.128 1.129.501.578.515 1.386.147 1.99l-.776 1.274c-.042.069-.058.185.002.315.112.238.213.481.303.728.048.135.142.205.22.225l1.45.352c.687.167 1.249.749 1.303 1.512.038.531.038 1.063 0 1.594-.054.763-.616 1.345-1.303 1.512l-1.45.352c-.078.019-.171.09-.221.225-.089.248-.19.491-.302.728-.061.13-.044.246-.002.315l.776 1.275c.368.603.353 1.411-.147 1.99-.349.402-.726.78-1.129 1.128-.578.501-1.386.515-1.99.147l-1.274-.776c-.069-.042-.185-.058-.314.002a8.606 8.606 0 0 1-.729.303c-.135.048-.205.142-.225.22l-.352 1.45c-.167.687-.749 1.249-1.512 1.303-.531.038-1.063.038-1.594 0-.763-.054-1.345-.616-1.512-1.303l-.352-1.45c-.019-.078-.09-.171-.225-.221a8.138 8.138 0 0 1-.728-.302c-.13-.061-.246-.044-.315-.002l-1.275.776c-.603.368-1.411.353-1.99-.147-.402-.349-.78-.726-1.128-1.129-.501-.578-.515-1.386-.147-1.99l.776-1.274c.042-.069.058-.185-.002-.314a8.606 8.606 0 0 1-.303-.729c-.048-.135-.142-.205-.22-.225l-1.45-.352c-.687-.167-1.249-.749-1.304-1.512a11.158 11.158 0 0 1 0-1.594c.055-.763.617-1.345 1.304-1.512l1.45-.352c.078-.019.171-.09.221-.225.089-.248.19-.491.302-.728.061-.13.044-.246.002-.315l-.776-1.275c-.368-.603-.353-1.411.147-1.99.349-.402.726-.78 1.129-1.128.578-.501 1.386-.515 1.99-.147l1.274.776c.069.042.185.058.315-.002.238-.112.481-.213.728-.303.135-.048.205-.142.225-.22l.352-1.45c.167-.687.749-1.249 1.512-1.304C11.466 1.01 11.732 1 12 1Zm-.69 1.525c-.055.004-.135.05-.161.161l-.353 1.45a1.832 1.832 0 0 1-1.172 1.277 7.147 7.147 0 0 0-.6.249 1.833 1.833 0 0 1-1.734-.074l-1.274-.776c-.098-.06-.186-.036-.228 0a9.774 9.774 0 0 0-.976.976c-.036.042-.06.131 0 .228l.776 1.274c.314.529.342 1.18.074 1.734a7.147 7.147 0 0 0-.249.6 1.831 1.831 0 0 1-1.278 1.173l-1.45.351c-.11.027-.156.107-.16.162a9.63 9.63 0 0 0 0 1.38c.004.055.05.135.161.161l1.45.353a1.832 1.832 0 0 1 1.277 1.172c.074.204.157.404.249.6.268.553.24 1.204-.074 1.733l-.776 1.275c-.06.098-.036.186 0 .228.301.348.628.675.976.976.042.036.131.06.228 0l1.274-.776a1.83 1.83 0 0 1 1.734-.075c.196.093.396.176.6.25a1.831 1.831 0 0 1 1.173 1.278l.351 1.45c.027.11.107.156.162.16a9.63 9.63 0 0 0 1.38 0c.055-.004.135-.05.161-.161l.353-1.45a1.834 1.834 0 0 1 1.172-1.278 6.82 6.82 0 0 0 .6-.248 1.831 1.831 0 0 1 1.733.074l1.275.776c.098.06.186.036.228 0 .348-.301.675-.628.976-.976.036-.042.06-.131 0-.228l-.776-1.275a1.834 1.834 0 0 1-.075-1.733c.093-.196.176-.396.25-.6a1.831 1.831 0 0 1 1.278-1.173l1.45-.351c.11-.027.156-.107.16-.162a9.63 9.63 0 0 0 0-1.38c-.004-.055-.05-.135-.161-.161l-1.45-.353c-.626-.152-1.08-.625-1.278-1.172a6.576 6.576 0 0 0-.248-.6 1.833 1.833 0 0 1 .074-1.734l.776-1.274c.06-.098.036-.186 0-.228a9.774 9.774 0 0 0-.976-.976c-.042-.036-.131-.06-.228 0l-1.275.776a1.831 1.831 0 0 1-1.733.074 6.88 6.88 0 0 0-.6-.249 1.835 1.835 0 0 1-1.173-1.278l-.351-1.45c-.027-.11-.107-.156-.162-.16a9.63 9.63 0 0 0-1.38 0Z"></path></svg>`,

    // entry types
    print: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Print</title><path fill-rule="evenodd" d="M0 3.75A.75.75 0 01.75 3h7.497c1.566 0 2.945.8 3.751 2.014A4.496 4.496 0 0115.75 3h7.5a.75.75 0 01.75.75v15.063a.75.75 0 01-.755.75l-7.682-.052a3 3 0 00-2.142.878l-.89.891a.75.75 0 01-1.061 0l-.902-.901a3 3 0 00-2.121-.879H.75a.75.75 0 01-.75-.75v-15zm11.247 3.747a3 3 0 00-3-2.997H1.5V18h6.947a4.5 4.5 0 012.803.98l-.003-11.483zm1.503 11.485V7.5a3 3 0 013-3h6.75v13.558l-6.927-.047a4.5 4.5 0 00-2.823.971z"></path></svg>`,
    online: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>Online</title><path fill-rule="evenodd" d="M3.5 3.75C3.5 2.784 4.284 2 5.25 2h13.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0118.75 13H5.25a1.75 1.75 0 01-1.75-1.75v-7.5zm1.75-.25a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h13.5a.25.25 0 00.25-.25v-7.5a.25.25 0 00-.25-.25H5.25zM1.5 15.75c0-.966.784-1.75 1.75-1.75h17.5c.966 0 1.75.784 1.75 1.75v4a1.75 1.75 0 01-1.75 1.75H3.25a1.75 1.75 0 01-1.75-1.75v-4zm1.75-.25a.25.25 0 00-.25.25v4c0 .138.112.25.25.25h17.5a.25.25 0 00.25-.25v-4a.25.25 0 00-.25-.25H3.25z"></path><path fill-rule="evenodd" d="M10 17.75a.75.75 0 01.75-.75h6.5a.75.75 0 010 1.5h-6.5a.75.75 0 01-.75-.75zm-4 0a.75.75 0 01.75-.75h.5a.75.75 0 010 1.5h-.5a.75.75 0 01-.75-.75z"></path></svg>`,
    cd: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><title>CD</title><path fill-rule="evenodd" d="M2.5 12a9.5 9.5 0 1119 0 9.5 9.5 0 01-19 0zM12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1zm0 13a2 2 0 100-4 2 2 0 000 4z"></path></svg>`,

    // urls
    external_url: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><title>External link</title><path fill-rule="evenodd" d="M10.604 1h4.146a.25.25 0 01.25.25v4.146a.25.25 0 01-.427.177L13.03 4.03 9.28 7.78a.75.75 0 01-1.06-1.06l3.75-3.75-1.543-1.543A.25.25 0 0110.604 1zM3.75 2A1.75 1.75 0 002 3.75v8.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0014 12.25v-3.5a.75.75 0 00-1.5 0v3.5a.25.25 0 01-.25.25h-8.5a.25.25 0 01-.25-.25v-8.5a.25.25 0 01.25-.25h3.5a.75.75 0 000-1.5h-3.5z"></path></svg>`,
    persistent_url: `<svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><title>Persistent URL</title><path fill-rule="evenodd" d="M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z"></path></svg>`,

    // diffs
    addition: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="24" height="24"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm1.062 4.312a1 1 0 1 0-2 0v2.75h-2.75a1 1 0 0 0 0 2h2.75v2.75a1 1 0 1 0 2 0v-2.75h2.75a1 1 0 1 0 0-2h-2.75Z"></path></svg>`,
    deletion: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M1 12C1 5.925 5.925 1 12 1s11 4.925 11 11-4.925 11-11 11S1 18.075 1 12Zm8.036-4.024a.751.751 0 0 0-1.042.018.751.751 0 0 0-.018 1.042L10.939 12l-2.963 2.963a.749.749 0 0 0 .326 1.275.749.749 0 0 0 .734-.215L12 13.06l2.963 2.964a.75.75 0 0 0 1.061-1.06L13.061 12l2.963-2.964a.749.749 0 0 0-.326-1.275.749.749 0 0 0-.734.215L12 10.939Z"></path></svg>`,
    modification: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M1 12C1 5.925 5.925 1 12 1s11 4.925 11 11-4.925 11-11 11S1 18.075 1 12Zm16.333-4.167a.825.825 0 0 0-1.166-1.166l-9.5 9.5a.825.825 0 0 0 1.166 1.166Z"></path></svg>`,
    contribution: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"></path></svg>`,

    // other
    info: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 24 24" width="24" height="24"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"></path></svg>`,
    available: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill-rule="evenodd" d="M1 12C1 5.925 5.925 1 12 1s11 4.925 11 11-4.925 11-11 11S1 18.075 1 12zm16.28-2.72a.75.75 0 00-1.06-1.06l-5.97 5.97-2.47-2.47a.75.75 0 00-1.06 1.06l3 3a.75.75 0 001.06 0l6.5-6.5z"></path></svg>`,
    not_available: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M9.036 7.976a.75.75 0 00-1.06 1.06L10.939 12l-2.963 2.963a.75.75 0 101.06 1.06L12 13.06l2.963 2.964a.75.75 0 001.061-1.06L13.061 12l2.963-2.964a.75.75 0 10-1.06-1.06L12 10.939 9.036 7.976z"></path><path fill-rule="evenodd" d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1zM2.5 12a9.5 9.5 0 1119 0 9.5 9.5 0 01-19 0z"></path></svg>`
}

const fieldLabels = {
    id: 'ID',
    title: 'Title',
    author: 'Authors',
    url: 'URL',
    fulltext_url: 'Full-text URL',
    archive_url: 'Archived URL',
    entry_type: 'Entry type',
    date: 'Year/date',
    publisher: 'Publisher',
    series: 'Series/periodical',
    ISSN: 'ISSN',
    ISBN: 'ISBN',
    DOI: 'DOI',
    QID: 'Wikidata ID',
    volume: 'Volume',
    issue: 'Issue',
    pages: 'Pages',
    edition: 'Edition',
    language: 'Language',
    license: 'License',
    key_type: 'Resource type',
    taxon: 'Taxon',
    taxon_scope: 'Taxon. scope',
    scope: 'Scope',
    region: 'Region',
    complete: 'Completeness',
    key_characteristics: 'Resource info',
    target_taxa: 'Taxon. level',
    listed_in: 'Referenced in',
    part_of: 'Part of',
    version_of: 'Version of',
    duplicate_of: 'Duplicate of',
    year: 'Year',
    decade: 'Decade',
    access: 'Access',
    taxa_data: 'Tax. data extr.',
    fulltext_domain: 'Full-text host'
}

const flagLabels = {
    MISSING_TAXA: 'Not all taxa named in the resource have yet been added to this list',
    MISSING_PARENT_TAXA: 'Not all parent taxa named in the resource have yet been added to this list',
    MISSING_SYNONYMS: 'Not all synonyms named in the resource have yet been added to this list',
    MISSING_AUTHORSHIP: 'Not all taxa named in the resource have their reported authorship yet in this list'
}

const LABELS = {
    access_public_domain: 'Public domain',
    access_open_license: 'Open license',
    access_full_text: 'Full text available, no license',
    access_no_full_text: 'No full text available',

    error_database: 'Error loading database',
    error_unknown: 'Unknown error',

    pagination_previous: 'Previous page',
    pagination_next: 'Next page',
    pagination_view_all: 'View all',
    pagination_view: 'View',
    pagination_search: 'Search',
    pagination_none: 'None',

    button_add: 'Add',
    button_remove: 'Remove',
    button_edit: 'Edit',
    button_add_field: 'Add field',

    url_archived: 'Archived',
    url_dwc: 'Download as Darwin Core',
    url_statistics: 'Statistics of these results',

    breakdown_total: 'Total',
    breakdown_other_arthropods: 'Other Arthropods',
    breadkown_other_animals: 'Other Animals',
    breakdown_other_chordata: 'Other Chordata',
    breakdown_other: 'Other',

    extracted_true: 'Extracted',
    extracted_false: 'Not extracted',
    complete_true: 'Complete',
    complete_false: 'Incomplete',
    complete_na: 'N/A',
    license_public_domain: 'Public domain',
    license_unclear: 'Unclear',
    license_na: 'Not specified',

    resource_continues_in: 'Continues in',

    contribution_suggestion: 'suggested this resource',
    contribution_addition: 'added this resource',
    contribution_modification: 'modified this resource',
    contribution_deletion: 'removed this resource',
    contribution_at: 'at',
    contribution_commit: 'Commit',

    gbif_license: 'Above data from the <a href="https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c">GBIF Backbone Taxonomy</a>, licensed under <a href="http://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.',
    col_license: 'Above data from <a href="https://www.catalogueoflife.org/">Catalogue of Life XR</a>, licensed under <a href="http://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.',
    col_license2: 'Data from <a href="https://www.catalogueoflife.org/">Catalogue of Life XR</a>, licensed under <a href="http://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.',
    holding_in_library: 'in',
    synonym_of: 'of',

    find_resources_error_select: 'Please select a result',
    find_resources_error_note: 'Note',
    find_resources_error_incomplete: 'These search results may be incomplete, and additional suitable identification resources may exist. Missing a specific resource?',
    find_resources_error_suggest: 'Suggest it for addition to the catalogue.',
    find_resources_in: 'In',
    find_resources_input_taxon: 'Taxon',
    find_resources_input_location: 'Location',
    find_resources_input_gbif_dataset: 'GBIF dataset',
    find_resources_input_resource: 'Resource',
    find_resources_input_coordinates: 'coordinates',
    find_resources_loading: 'Loading...',
    find_resources_loading_location: 'Loading location info...',
    find_resources_loading_checklist: 'Loading checklist...',
    find_resources_sort_total_score: 'Total score',
    find_resources_sort_species: 'Species',
    find_resources_sort_applicability: 'Applicability',
    find_resources_sort_usability: 'Usability',
    find_resources_sort_recency: 'Recency',

    functions: {
        resources: n => n === 1 ? '1 resource' : `${n} resources`,
        taxa: n => n === 1 ? '1 taxon' : `${n} taxa`,
        results: n => n === 1 ? '1 result' : `${n} results`,

        search_result_count: (n, total) => `Displaying ${LABELS.functions.results(n)} of ${total} total.`,
        unknown_holding: title => 'Unknown holding' + (title ? `: ${title}` : ''),
        find_resources_loading_checklist: n => `Loading checklist (${n} taxa)...`,
        find_resources_view_editions_versions: n => `View all ${n} editions/versions`
    },

    // Only different when translated
    entry_type: { get (key) { return this[key] || key } },
    key_type: { get (key) { return this[key] || key } },
    taxon_rank: { get (key) { return this[key] || key } },
    taxon_status: { get (key) { return this[key] || key } },
    browse_columns: { get (key) { return this[key] || key } },
    continents: { get (key) { return this[key] || key } }
}

if (PAGE_LANG === 'nl') {
    Object.assign(fieldLabels, {
        id: 'ID',
        title: 'Titel',
        author: 'Auteurs',
        url: 'URL',
        fulltext_url: 'Tekst-URL',
        archive_url: 'Archief-URL',
        entry_type: 'Type publicatie',
        date: 'Jaar/datum',
        publisher: 'Uitgever',
        series: 'Serie/tijdschrift',
        ISSN: 'ISSN',
        ISBN: 'ISBN',
        DOI: 'DOI',
        QID: 'Wikidata ID',
        volume: 'Volume',
        issue: 'Nummer',
        pages: 'Pagina\'s',
        edition: 'Editie',
        language: 'Taal',
        license: 'Licentie',
        key_type: 'Type hulpmiddel',
        taxon: 'Taxon',
        taxon_scope: 'Taxon. bereik',
        scope: 'Bereik',
        region: 'Gebied',
        complete: 'Volledigheid',
        key_characteristics: 'Info sleutel',
        target_taxa: 'Taxon. niveau',
        listed_in: 'Gerefereerd in',
        part_of: 'Onderdeel van',
        version_of: 'Versie van',
        duplicate_of: 'Duplicaat van',
        year: 'Jaar',
        decade: 'Decennium',
        access: 'Toegang',
        taxa_data: 'Soortenlijst beschikbaar',
        fulltext_domain: 'Aanbieder tekst'
    })

    Object.assign(flagLabels, {
        MISSING_TAXA: 'Niet alle taxa uit de bron zijn al toegevoegd',
        MISSING_PARENT_TAXA: 'Niet alle classificatie-informatie uit de bron is al toegevoegd',
        MISSING_SYNONYMS: 'Niet alle synoniemen uit de bron zijn al toegevoegd',
        MISSING_AUTHORSHIP: 'Niet alle auteurscitaties uit de bron zijn al toegevoegd'
    })

    Object.assign(LABELS, {
        access_public_domain: 'Publiek domein',
        access_open_license: 'Open licentie',
        access_full_text: 'Inhoud beschikbaar, geen licentie',
        access_no_full_text: 'Inhoud niet beschikbaar',
        error_database: 'Foutmelding bij inladen van database',
        error_unknown: 'Onbekende foutmelding',
        pagination_previous: 'Vorige pagina',
        pagination_next: 'Volgende pagina',
        pagination_view_all: 'Toon alle resultaten',
        pagination_view: 'Bekijk',
        pagination_search: 'Zoek',
        pagination_none: 'Geen',
        button_add: 'Voeg to',
        button_remove: 'Verwijder',
        button_edit: 'Bewerk',
        button_add_field: 'Voeg veld to',
        url_archived: 'Gearchiveerd',
        url_dwc: 'Download als Darwin Core',
        url_statistics: 'Statistieken van deze resultaten',
        breakdown_total: 'Totaal',
        breakdown_other_arthropods: 'Andere Geleedpotigen',
        breakdown_other_animals: 'Andere Dieren',
        breakdown_other_chordata: 'Andere Gewervelden',
        breakdown_other: 'Anders',
        extracted_true: 'Met soortenlijst',
        extracted_false: 'Zonder soortenlijst',
        complete_true: 'Volledig',
        complete_false: 'Niet volledig',
        complete_na: 'N. v. t.',
        license_public_domain: 'Publiek domein',
        license_unclear: 'Onduidelijk',
        license_na: 'Niet gespecificeerd',
        resource_continues_in: 'Vervolgd in',
        contribution_suggestion: 'stelde deze bron voor',
        contribution_addition: 'voegde deze bron toe',
        contribution_modification: 'paste deze bron aan',
        contribution_deletion: 'verwijderde deze bron',
        contribution_at: 'op',
        contribution_commit: 'Commit',
        gbif_license: 'Bovenstaande data van de <a href="https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c">GBIF Backbone Taxonomy</a>, beschikbaar onder de licentie <a href="http://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.',
        col_license: 'Bovenstaande data van de <a href="https://www.catalogueoflife.org/">Catalogue of Life XR</a>, beschikbaar onder de licentie <a href="http://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.',
        col_license2: 'Data van de <a href="https://www.catalogueoflife.org/">Catalogue of Life XR</a>, beschikbaar onder de licentie <a href="http://creativecommons.org/licenses/by/4.0/legalcode">CC BY 4.0</a>.',
        holding_in_library: 'in',
        synonym_of: 'van',
        find_resources_error_select: 'Selecteer een resultaat',
        find_resources_error_note: 'Opmerking',
        find_resources_error_incomplete: 'Deze zoekresultaten kunnen incompleet zijn, en zou kunnen dat elders meer relevante hulpmiddelen voor het determineren van deze waarneming te vinden zijn. Ontbreekt er iets specifieks?',
        find_resources_error_suggest: 'Stel het voor als toevoeging in de catalogus.',
        find_resources_in: 'In',
        find_resources_input_taxon: 'Taxon',
        find_resources_input_location: 'Locatie',
        find_resources_input_gbif_dataset: 'GBIF-dataset',
        find_resources_input_resource: 'Sleutel',
        find_resources_input_coordinates: 'coördinaten',
        find_resources_loading: 'Laden...',
        find_resources_loading_location: 'Laden van locatie-info...',
        find_resources_loading_checklist: 'Laden van de soortenlijst...',
        find_resources_sort_total_score: 'Totale score',
        find_resources_sort_species: 'Soorten',
        find_resources_sort_applicability: 'Toepasselijkheid',
        find_resources_sort_usability: 'Bruikbaarheid',
        find_resources_sort_recency: 'Actueelheid',
    })

    Object.assign(LABELS.functions, {
        resources: n => n === 1 ? '1 publicatie' : `${n} publicaties`,
        taxa: n => n === 1 ? '1 taxon' : `${n} taxa`,
        results: n => n === 1 ? '1 resultaat' : `${n} resultaten`,

        search_result_count: (n, total) => `${n} van de ${LABELS.functions.results(total)}.`,
        unknown_holding: title => 'Onbekend exemplaar' + (title ? `: ${title}` : ''),
        find_resources_loading_checklist: n => `Laden van de soortenlijst (${n} taxa)...`,
        find_resources_view_editions_versions: n => `Bekijk alle ${n} edities/versies`
    })

    Object.assign(LABELS.entry_type, {
        print: 'gedrukt',
        online: 'digitaal',
        cd: 'cd'
    })

    Object.assign(LABELS.key_type, {
        key: 'sleutel',
        reference: 'soortbeschrijvingen',
        matrix: 'matrix',
        collection: 'verzameling',
        checklist: 'soortenlijst',
        algorithm: 'algoritme',
        gallery: 'afbeeldingen',
        supplement: 'addenda/errata'
    })

    Object.assign(LABELS.taxon_rank, {
        cultivar: 'cultivar',
        stirps: 'stirps',
        race: 'ras',
        aberration: 'aberratie',
        form: 'form',
        variety: 'variëteit',
        subspecies: 'ondersoort',
        species: 'soort',
        complex: 'complex',
        aggregate: 'aggregaat',
        group: 'groep',
        subgroup: 'subgroep',
        series: 'serie',
        subsection: 'subsectie',
        section: 'sectie',
        subgenus: 'ondergeslacht',
        genus: 'geslacht',
        subtribe: 'subtribus',
        tribe: 'tribus',
        subfamily: 'onderfamilie',
        family: 'familie',
        superfamily: 'superfamilie',
        infraorder: 'infraorde',
        suborder: 'onderorde',
        order: 'orde',
        superorder: 'superorde',
        infraclass: 'infraklasse',
        subclass: 'onderklasse',
        class: 'klasse',
        subphylum: 'onderphylum',
        phylum: 'phylum'
    })

    Object.assign(LABELS.taxon_status, {
        accepted: 'geaccepteerd',
        doubtful: 'nomen dubium',
        synonym: 'synoniem',
        'heterotypic synonym': 'heterotypisch synoniem',
        'homotypic synonym': 'homotypisch synoniem',
        'proparte synonym': 'pro parte synoniem',
        misapplied: 'onterecht gebruikt'
    })

    Object.assign(LABELS.browse_columns, {
        Author: 'Auteur',
        Place: 'Gebied',
        Publisher: 'Uitgever',
        Series: 'Serie',
        'Located in': 'Gelegen in',
        'Other names': 'Andere namen',
        Works: 'Publicaties'
    })

    Object.assign(LABELS.continents, {
        Africa: 'Afrika',
        Asia: 'Azië',
        Europe: 'Europa',
        'North America': 'Noord-Amerika',
        Oceania: 'Oceanië',
        'South America': 'Zuid-Amerika'
    })
}

async function loadCsv (url) {
    const request = await fetch(url)
    const file = await request.text()

    return (file.trim() + '\n')
        .match(/("([^"]|"")*?"|[^,\n]*)(,|\n)/g)
        .reduce((rows, value) => {
            const last = rows[rows.length - 1]
            if (value.endsWith('\n')) {
                rows.push([])
            }
            value = value.replace(/[,\n]$/, '')
            last.push(value.startsWith('"') ? value.replace(/""/g, '"').slice(1, -1) : value)
            return rows
        }, [[]])
        .slice(0, -1)
}

async function extendCatalog (rows) {
  const headers = rows[0].concat('year', 'decade', 'access', 'taxa_data', 'fulltext_domain')
  const i = {
    date: headers.indexOf('date'),
    license: headers.indexOf('license'),
    url: headers.indexOf('url'),
    fulltext_url: headers.indexOf('fulltext_url'),
    archive_url: headers.indexOf('archive_url')
  }
  const keys = await loadKeys()

  const rest = rows.slice(1).map(row => {
    const date = row[i.date]
    const year = date ? parseInt(date) : ''
    const decade = year ? year - (year % 10) : ''

    const license = row[i.license]
    const url = row[i.url]
    const fulltextUrl = row[i.fulltext_url]
    const archiveUrl = row[i.archive_url]
    const access = license === '<public domain>'
        ? LABELS.access_public_domain
        : license && !license.endsWith('?>')
            ? LABELS.access_open_license
            : fulltextUrl || (archiveUrl && (!url || !archiveUrl.endsWith(url) || url === fulltextUrl))
                ? LABELS.access_full_text
                : LABELS.access_no_full_text
    const taxaData = keys.hasOwnProperty(row[0] + ':1').toString()
    const fulltextDomain = row[i.fulltext_url] ? (new URL(row[i.fulltext_url])).hostname.replace(/^www\./, '') : ''

    return row.concat(year.toString(), decade.toString(), access, taxaData, fulltextDomain)
  })

  return [headers, ...rest]
}

async function indexCsv (url, header) {
    const [headers, ...rows] = await loadCsv(url)

    return rows
        .map(row => row.reduce((object, value, index) => {
            object[headers[index]] = value
            return object
        }, {}))
        .reduce((index, row) => {
            index[row[header]] = row
            return index
        }, {})
}

async function loadCatalog () {
    return extendCatalog(await loadCsv('/assets/data/catalog.csv'))
}

function filterCatalog (headers, rows, searchField, searchQuery) {
    if (!searchQuery) {
        return rows
    }

    const searchFieldIndex = headers.indexOf(searchField)
    const searchFieldSingle = searchField && searchField !== '*'

    const searchQueryNormalized = searchQuery.toLowerCase()
    const searchQueryMultiple = !searchFieldSingle && searchQueryNormalized.includes(' ')
    const searchQueryParts = searchQueryNormalized.split(' ')

    return rows.filter(function (row) {
        const field = searchFieldSingle ? row[searchFieldIndex] : row.join('\u001D')
        const fieldNormalized = field.toLowerCase()

        if (searchQueryMultiple) {
            return searchQueryParts.every(part => fieldNormalized.includes(part))
        }

        return fieldNormalized.includes(searchQueryNormalized)
    })
}

const loadKeys = (function () {
    const url = '/assets/data/resources/index.json'
    let resources

    return async function loadKeys () {
        if (!resources) {
            resources = await fetch(url).then(response => response.json())
        }
        return resources
    }
})()

async function loadKey (id) {
    const metadata = (await loadKeys())[id]

    const fileId = id.split(':').join('-')
    const taxa = await indexCsv(`/assets/data/resources/dwc/${fileId}.csv`, 'scientificNameID')

    return { metadata, taxa }
}

async function loadSettings () {
    return new Promise(function (resolve, reject) {
        const DBOpenRequest = window.indexedDB.open('settings', 1)
        DBOpenRequest.onerror = () => reject(new Error(LABELS.error_database))
        DBOpenRequest.onsuccess = () => resolve(DBOpenRequest.result)
        DBOpenRequest.onupgradeneeded = (event) => {
            const db = event.target.result

            if (!db.objectStoreNames.contains('libraries')) {
                const store = db.createObjectStore('libraries', { keyPath: ['libraryId', 'itemId'] })
                store.createIndex('catalogId', 'catalogId')
            }

            if (!db.objectStoreNames.contains('settings')) {
                db.createObjectStore('settings', { keyPath: 'key' })
            }
        }
    })
}

async function getLibraryHoldings (db, id) {
    const store = db.transaction(['libraries'], 'readonly').objectStore('libraries')
    return new Promise(function (resolve, reject) {
        const request = store.index('catalogId').getAll(id)
        request.onerror = () => reject(LABELS.error_unknown)
        request.onsuccess = (event) => resolve(event.target.result)
    })
}

function formatAuthors (value) {
    return formatLinkedList(value, author => `${URL_PREFIX}/catalog/author/?name=${author}`)
}

function formatLinkedList (list, makeUrl) {
    if (list.length === 0) { return list }
    const values = Array.isArray(list) ? list : list.split('; ')
    const nodes = []
    let i = values.length

    for (const value of values) {
        const a = document.createElement('a')
        a.setAttribute('href', makeUrl(value))
        a.textContent = value
        nodes.push(a)

        if (i > 2) {
            nodes.push(', ')
        } else if (i > 1) {
            nodes.push(' & ')
        }

        i--
    }

    return nodes
}

function parseTaxonName (taxon) {
    const [name, authorship] = taxon.match(/^([A-Z]\S*(?: [a-z]\S*){0,2})(?: (.+))?$/).slice(1)
    return { name, authorship }
}

function parseResourceTaxonName (taxon) {
    const authorship = taxon.scientificNameAuthorship
    const name = authorship ? taxon.scientificName.slice(0, -1 - authorship.length) : taxon.scientificName

    return { name, authorship }
}

function formatTaxonName (name, authorship, rank) {
    const fragment = document.createDocumentFragment()

    if (['genus', 'subgenus', 'species'].includes(rank)) {
        const i = document.createElement('i')
        i.textContent = name
        fragment.append(i)
    } else if ('group' === rank) {
        const parts = name.match(/^(.+?)((-group)?)$/)
        const i = document.createElement('i')
        i.textContent = parts[1]
        fragment.append(i)
        fragment.append(parts[2])
    } else if (['subspecies', 'variety', 'form', 'race', 'stirps', 'aberration'].includes(rank)) {
        const parts = name.match(/^(\S+ \S+)(.+?)(\S+)$/)
        const start = document.createElement('i')
        start.textContent = parts[1]
        fragment.append(start)
        fragment.append(parts[2])
        const end = document.createElement('i')
        end.textContent = parts[3]
        fragment.append(end)
    } else if ('cultivar' === rank) {
        const parts = name.match(/^(\S+ \S+)(.+?)( \S+)$/)
        const start = document.createElement('i')
        start.textContent = parts[1]
        fragment.append(start)
        fragment.append(parts[3])
    } else {
        fragment.append(name)
    }

    if (authorship) {
        fragment.append(' ' + authorship)
    }

    return fragment
}

function getPaginationState (search, defaultLimit = 50) {
    const searchPage = parseInt(search.get('page') || 1)
    const searchLimit = parseInt(search.get('limit') || defaultLimit)

    return { searchPage, searchLimit }
}

function formatPagination (pagination, searchPage, searchLimit, totalCount) {
    const searchPages = Math.ceil(totalCount / searchLimit)
    const paginationContext = 2

    function makePaginationLink (page, limit, text, label) {
        const navigationItem = document.createElement('li')
        const navigationLink = document.createElement('a')
        navigationLink.textContent = text || page

        const url = new URL(window.location)
        url.searchParams.set('page', page)
        url.searchParams.set('limit', limit)
        navigationLink.setAttribute('href', url.toString())
        navigationLink.setAttribute('aria-label', label || `Page ${page}`)
        if (page === searchPage) {
            navigationLink.setAttribute('aria-current', 'true')
        }

        navigationItem.appendChild(navigationLink)
        pagination.appendChild(navigationItem)
    }

    if (searchPage > 1) {
        makePaginationLink(searchPage - 1, searchLimit, '<', LABELS.pagination_previous)
    }
    if (searchPage > 1 + paginationContext) {
        makePaginationLink(1, searchLimit)
    }
    if (searchPage > 2 + paginationContext) {
        const navigationItem = document.createElement('li')
        navigationItem.textContent = '...'
        pagination.appendChild(navigationItem)
    }
    for (let page = Math.max(1, searchPage - paginationContext); page <= Math.min(searchPages, searchPage + paginationContext); page++) {
        makePaginationLink(page, searchLimit)
    }
    if (searchPage < searchPages - paginationContext - 1) {
        const navigationItem = document.createElement('li')
        navigationItem.textContent = '...'
        pagination.appendChild(navigationItem)
    }
    if (searchPage < searchPages - paginationContext) {
        makePaginationLink(searchPages, searchLimit)
    }
    if (searchPage < searchPages) {
        makePaginationLink(searchPage + 1, searchLimit, '>', LABELS.pagination_next)
    }
}
