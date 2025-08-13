document.querySelectorAll('.topics-section a').forEach(topicLink => {
    topicLink.addEventListener('click', function(e) {
        e.preventDefault();
        const topic = this.getAttribute('data-topic');
        loadNotes(topic);
    });
});

function loadNotes(topic) {
    const notesContent = document.getElementById('notes-content');
    
    let notes = '';
    switch(topic) {
        case 'java':
            notes = `<h3>Java Notes</h3>
                    <a href="https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/Java_Complete_Notes.pdf" target="_blank" class="pdf-link">View Java Notes (PDF)</a>`;
            break;
        case 'c++':
            notes = `<h3>C++ Notes</h3>
                    <a href="https://drive.google.com/drive/folders/1OTeptkNFmtBSoMqW6oxiWmvDUrQl6Peo" target="_blank" class="pdf-link">View C++ Notes (PDF)</a>`;
            break;
        case 'html':
            notes = `<h3>HTML Notes</h3>
                    <a href="https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/HTML_Complete_Notes.pdf" target="_blank" class="pdf-link">View HTML Notes (PDF)</a>`;
            break;
        case 'css':
            notes = `<h3>CSS Notes</h3>
                    <a href="https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/CSS_Complete_Notes.pdf" target="_blank" class="pdf-link">View CSS Notes (PDF)</a>`;
            break;
        case 'javascript':
            notes = `<h3>JavaScript Notes</h3>
                    <a href="https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/JS_Chapterwise_Notes.pdf" target="_blank" class="pdf-link">View JavaScript Notes (PDF)</a>`;
            break;
            case 'C Programming':
            notes = `<h3>C Programming Notes</h3>
                    <a href="https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/C_Complete_Notes.pdf" target="_blank" class="pdf-link">View C Programming Notes (PDF)</a>`;
            break;
            case 'Python':
            notes = `<h3>Python Notes</h3>
                    <a href="https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/Python_Complete_Notes.pdf" target="_blank" class="pdf-link">View Python Notes (PDF)</a>`;
            break;
            case 'MySql':
            notes = `<h3>MySql Cheatsheet</h3>
                    <a href="https://www.codewithharry.com/blogpost/mysql-cheatsheet/#google_vignette" target="_blank" class="pdf-link">MySql Cheatsheet</a>`;
            break;
            case 'PHP':
            notes = `<h3>PHP Cheatsheet</h3>
                    <a href="https://www.codewithharry.com/blogpost/php-cheatsheet/" target="_blank" class="pdf-link">PHP Cheatsheet</a>`;
            break;
            case 'Django':
            notes = `<h3>Django Cheatsheet</h3>
                    <a href="https://www.codewithharry.com/blogpost/django-cheatsheet/#google_vignette" target="_blank" class="pdf-link">Django Cheatsheet</a>`;
            break;
        default:
            notes = <p>Please select a topic to view the notes.</p>;
    }
    
    notesContent.innerHTML = notes;
}