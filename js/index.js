
    const folderBody = document.querySelector('.folder-body');
    const tab0 = document.getElementById('tab0');

    folderBody.addEventListener('click', (event) => {
        if (event.target === folderBody) {
            tab0.checked = true;
        }
    });