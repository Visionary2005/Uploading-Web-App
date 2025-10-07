let dropAreas = document.getElementsByClassName("drop-area");
let inputFiles = document.getElementsByClassName("input-file");
let imageViews = document.getElementsByClassName("img-view");

function handleFile(inputFile, imageView) {
    const files = inputFile.files;
    if (!files || files.length === 0) {
        imageView.innerHTML = '<img src="./icons/cloud-up-svgrepo-com.svg" alt="Upload Icon"><p>Drag and drop or click here<br>to upload **multiple** images or **PDFs**</p>';
        imageView.style.backgroundImage = 'none';
        imageView.style.border = "2px dashed #bbb5ff";
        return;
    }

    const isMultipleFile = inputFile.hasAttribute('multiple');
    
    imageView.innerHTML = "";
    imageView.style.border = "none";
    imageView.style.backgroundRepeat = "no-repeat";

    if (isMultipleFile) {
        const fileList = document.createElement('ul');
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const listItem = document.createElement('li');
            
            let fileIcon = '';
            if (file.type === 'application/pdf') {
                fileIcon = '📄 ';
            } else if (file.type.startsWith('image/')) {
                fileIcon = '🖼️ ';
            } else {
                fileIcon = '📎 ';
            }

            listItem.textContent = `${fileIcon} ${file.name}`;
            fileList.appendChild(listItem);
        }
        
        const heading = document.createElement('h4');
        heading.textContent = `${files.length} File(s) Uploaded:`;
        heading.style.textAlign = 'center';
        heading.style.padding = '10px 0 5px 0';

        imageView.appendChild(heading);
        imageView.appendChild(fileList);
        
        imageView.style.backgroundImage = 'none';
        imageView.style.backgroundSize = 'initial';
    } else {
        const file = files[0];
        if (file.type.startsWith('image/')) {
            let imgLink = URL.createObjectURL(file);
            imageView.style.backgroundImage = `url(${imgLink})`;
            imageView.style.backgroundSize = "cover";
            imageView.style.backgroundPosition = "center";
        } else {
            imageView.innerHTML = '<img src="./icons/cloud-up-svgrepo-com.svg" alt="Upload Icon"><p>Uploaded: ' + file.name + '<br> (Non-image file)</p>';
        }
    }
}

function mergeFileLists(inputFile, newFiles) {
    const dataTransfer = new DataTransfer();
    
    const existingFiles = inputFile.files;
    if (existingFiles) {
        for (let i = 0; i < existingFiles.length; i++) {
            dataTransfer.items.add(existingFiles[i]);
        }
    }

    for (let i = 0; i < newFiles.length; i++) {
        dataTransfer.items.add(newFiles[i]);
    }

    return dataTransfer.files;
}


for (let i = 0; i < dropAreas.length; i++) {
    const dropArea = dropAreas[i];
    const inputFile = inputFiles[i];
    const imageView = imageViews[i];
    
    const isMultipleFile = inputFile.hasAttribute('multiple');

    inputFile.addEventListener("change", function(e) {
        if (isMultipleFile) {
            
            const existingFiles = inputFile.files;
            const newlySelectedFiles = e.target.files;
            
            if (e.target.dataset.isFirstClick === 'true') {
                handleFile(inputFile, imageView);
            } else {
                handleFile(inputFile, imageView);
            }
        } else {
            handleFile(inputFile, imageView);
        }
    });

    dropArea.addEventListener("dragover", function(e) {
        e.preventDefault();
        dropArea.classList.add("hover");
    });

    dropArea.addEventListener("dragleave", function() {
        dropArea.classList.remove("hover");
    });

    dropArea.addEventListener("drop", function(e) {
        e.preventDefault();
        dropArea.classList.remove("hover");
        
        const droppedFiles = e.dataTransfer.files;

        if (droppedFiles.length > 0) {
            if (isMultipleFile) {
                inputFile.files = mergeFileLists(inputFile, droppedFiles);
            } else {
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(droppedFiles[0]);
                inputFile.files = dataTransfer.files;
            }
            handleFile(inputFile, imageView);
        }
    });
}