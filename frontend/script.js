async function uploadImage() {

    const fileInput = document.getElementById("imageFile");

    if (!fileInput.files.length) {
        alert("Please select an image");
        return;
    }

    const file = fileInput.files[0];

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {

        const base64Image = reader.result.split(",")[1];

        const response = await fetch("https://ea62od6sob.execute-api.ap-south-1.amazonaws.com/upload", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                image: base64Image,
                fileName: file.name
            })
        });

        const data = await response.json();

        document.getElementById("result").innerHTML = `
            <h3>Uploaded Image</h3>
            <img src="${data.imageUrl}" />
        `;
    };
}