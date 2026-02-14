var canvas = document.getElementById("starfield");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var context = canvas.getContext("2d");
var stars = 500;
var colorrange = [0, 60, 240];
var starArray = [];

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Initialize stars with random opacity values
for (var i = 0; i < stars; i++) {
    var x = Math.random() * canvas.offsetWidth;
    var y = Math.random() * canvas.offsetHeight;
    var radius = Math.random() * 1.2;
    var hue = colorrange[getRandom(0, colorrange.length - 1)];
    var sat = getRandom(50, 100);
    var opacity = Math.random();
    starArray.push({ x, y, radius, hue, sat, opacity });
}

var frameNumber = 0;
var opacity = 0;
var secondOpacity = 0;
var thirdOpacity = 0;

var baseFrame = context.getImageData(0, 0, window.innerWidth, window.innerHeight);

function drawStars() {
    for (var i = 0; i < stars; i++) {
        var star = starArray[i];

        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, 360);
        context.fillStyle = "hsla(" + star.hue + ", " + star.sat + "%, 88%, " + star.opacity + ")";
        context.fill();
    }
}

function updateStars() {
    for (var i = 0; i < stars; i++) {
        if (Math.random() > 0.99) {
            starArray[i].opacity = Math.random();
        }
    }
}

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const responseButtons = document.getElementById("response-buttons");
const mediaContainer = document.getElementById("media-container");
const finalMessage = document.getElementById("final-message");
const boomSound = document.getElementById("sound-boom");
const bazookaSound = document.getElementById("sound-bazooka");

noButton.addEventListener("click", () => {
    boomSound.currentTime = 0;
    boomSound.play();

    // Show The Rock GIF
    mediaContainer.innerHTML = '<img src="public/images/the-rock.gif" alt="The Rock" style="width: 100%; max-width: 300px; border-radius: 10px;">';
    mediaContainer.classList.remove("hidden");
    mediaContainer.style.top = "20%"; // Move GIF slightly lower (was 10%)

    // Hide No button and update text
    noButton.style.display = "none";

    // Optional: Add text feedback
    const feedback = document.createElement("div");
    feedback.textContent = "Try choosing again";
    feedback.style.color = "white";
    feedback.style.marginTop = "10px";
    feedback.style.fontSize = "20px";
    feedback.style.fontFamily = "'Comic Sans MS', cursive, sans-serif";
    mediaContainer.appendChild(feedback);
});

yesButton.addEventListener("click", () => {
    bazookaSound.currentTime = 0;
    bazookaSound.play();

    // Hide everything else
    canvas.style.display = "none";
    responseButtons.style.display = "none";
    mediaContainer.innerHTML = ''; // Clear previous GIF
    mediaContainer.classList.remove("hidden");
    mediaContainer.style.top = "50%"; // Reset position for Yes screen

    // Show AI Baby GIF
    mediaContainer.innerHTML = `
        <img src="public/images/ai-baby.gif" alt="AI Baby" style="width: 100%; max-width: 800px; border-radius: 10px;">
        <div style="
            color: white; 
            margin-top: 20px; 
            font-size: 30px; 
            font-family: 'Comic Sans MS', cursive, sans-serif;
            text-align: center;
        ">За тэгвэл буцаж ирэхээр чинь уулзаад чанга тэвэрнээ.</div>
    `;

    // Center the container nicely for the final screen
    mediaContainer.style.position = "absolute";
    mediaContainer.style.top = "50%";
    mediaContainer.style.left = "50%";
    mediaContainer.style.transform = "translate(-50%, -50%)";
    mediaContainer.style.textAlign = "center";
    mediaContainer.style.zIndex = "1000";
});

function drawTextWithLineBreaks(lines, x, y, fontSize, lineHeight) {
    lines.forEach((line, index) => {
        context.fillText(line, x, y + index * (fontSize + lineHeight));
    });
}

function drawText() {
    var fontSize = Math.min(30, window.innerWidth / 24); // Adjust font size based on screen width
    var lineHeight = 8;

    context.font = fontSize + "px Comic Sans MS";
    context.textAlign = "center";

    // glow effect
    context.shadowColor = "rgba(45, 45, 255, 1)";
    context.shadowBlur = 8;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;

    if (frameNumber < 250) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Аки, миний ааш муутай гүнж,", "HR-аар орж ирсэн тэр өдөр л би.."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Аки, миний ааш муутай гүнж, HR-аар орж ирсэн тэр өдөр л би..", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 250 && frameNumber < 500) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Аки, миний ааш муутай гүнж,", "HR-аар орж ирсэн тэр өдөр л би.."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Аки, миний ааш муутай гүнж, HR-аар орж ирсэн тэр өдөр л би..", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Meme sequence: 500-1000
    if (frameNumber == 500) {
        opacity = 0;
    }
    if (frameNumber > 500 && frameNumber < 750) {
        mediaContainer.classList.remove("hidden");
        if (mediaContainer.innerHTML === '') {
            mediaContainer.innerHTML = '<img src="public/images/hoo-lee-sheet.gif" alt="Wow" style="width: 100%; max-width: 300px; border-radius: 10px;">';
            mediaContainer.style.position = "absolute";
            mediaContainer.style.top = "20%";
            mediaContainer.style.left = "50%";
            mediaContainer.style.transform = "translateX(-50%)";
        }
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        context.fillText("woaw ymr huurhun ohinbe gej bodson", canvas.width / 2, canvas.height / 2 + 150);
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 750 && frameNumber < 1000) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        context.fillText("woaw ymr huurhun ohinbe gej bodson", canvas.width / 2, canvas.height / 2 + 150);
        opacity = opacity - 0.01;
    }

    // Sequence 1: 1000-1500
    if (frameNumber == 1000) {
        opacity = 0;
        mediaContainer.classList.add("hidden");
        mediaContainer.innerHTML = '';
    }
    if (frameNumber > 1000 && frameNumber < 1250) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Чи гаднаа жаахан шулуухан мөртлөө,", "дотроо жижигхэн гүнж шиг —"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Чи гаднаа жаахан шулуухан мөртлөө дотроо жижигхэн гүнж шиг —", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 1250 && frameNumber < 1500) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Чи гаднаа жаахан шулуухан мөртлөө,", "дотроо жижигхэн гүнж шиг —"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Чи гаднаа жаахан шулуухан мөртлөө дотроо жижигхэн гүнж шиг —", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Sequence 2: 1500-2000
    if (frameNumber == 1500) opacity = 0;
    if (frameNumber > 1500 && frameNumber < 1750) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["хамгийн гоё нь хайраа гоё үгээр биш,", "яг үйлдлээрээ мэдрүүлдэг."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("хамгийн гоё нь хайраа гоё үгээр биш, яг үйлдлээрээ мэдрүүлдэг.", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 1750 && frameNumber < 2000) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["хамгийн гоё нь хайраа гоё үгээр биш,", "яг үйлдлээрээ мэдрүүлдэг."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("хамгийн гоё нь хайраа гоё үгээр биш, яг үйлдлээрээ мэдрүүлдэг.", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Sequence 3: 2000-2500
    if (frameNumber == 2000) opacity = 0;
    if (frameNumber > 2000 && frameNumber < 2250) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Бас миний хоолыг дандаа", "10-аас 9 гэж үнэлнэ…"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Бас миний хоолыг дандаа 10-аас 9 гэж үнэлнэ…", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 2250 && frameNumber < 2500) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Бас миний хоолыг дандаа", "10-аас 9 гэж үнэлнэ…"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Бас миний хоолыг дандаа 10-аас 9 гэж үнэлнэ…", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Sequence 4: 2500-3000
    if (frameNumber == 2500) opacity = 0;
    if (frameNumber > 2500 && frameNumber < 2750) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["тэгэхэд нь би “за яахав,", "10 нь өөр дээр чинь байгаа”", "гэж боддог шүү 😌"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("тэгэхэд нь би “за яахав, 10 нь өөр дээр чинь байгаа” гэж боддог шүү 😌", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 2750 && frameNumber < 3000) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["тэгэхэд нь би “за яахав,", "10 нь өөр дээр чинь байгаа”", "гэж боддог шүү 😌"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("тэгэхэд нь би “за яахав, 10 нь өөр дээр чинь байгаа” гэж боддог шүү 😌", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Sequence 5: 3000-3500
    if (frameNumber == 3000) opacity = 0;
    if (frameNumber > 3000 && frameNumber < 3250) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Энэ Валентинаар хамт байж чадахгүй нь харамсалтай.", "Төсөв, ажил гээд баахан юм давхцаад…"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Энэ Валентинаар хамт байж чадахгүй нь харамсалтай. Төсөв, ажил гээд баахан юм давхцаад…", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 3250 && frameNumber < 3500) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Энэ Валентинаар хамт байж чадахгүй нь харамсалтай.", "Төсөв, ажил гээд баахан юм давхцаад…"], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Энэ Валентинаар хамт байж чадахгүй нь харамсалтай. Төсөв, ажил гээд баахан юм давхцаад…", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Sequence 6: 3500-4000
    if (frameNumber == 3500) opacity = 0;
    if (frameNumber > 3500 && frameNumber < 3750) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["гэхдээ миний зүрх чинь чамтай.", "Боракайг хамт үзнэ. Дараа нь Франц ч явна."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("гэхдээ миний зүрх чинь чамтай. Боракайг хамт үзнэ. Дараа нь Франц ч явна.", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 3750 && frameNumber < 4000) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["гэхдээ миний зүрх чинь чамтай.", "Боракайг хамт үзнэ. Дараа нь Франц ч явна."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("гэхдээ миний зүрх чинь чамтай. Боракайг хамт үзнэ. Дараа нь Франц ч явна.", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Sequence 7: 4000-4500
    if (frameNumber == 4000) opacity = 0;
    if (frameNumber > 4000 && frameNumber < 4250) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Чиний мөрөөдлүүдийг би аажмаар", "ч гэсэн заавал биелүүлнэ."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Чиний мөрөөдлүүдийг би аажмаар ч гэсэн заавал биелүүлнэ.", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity + 0.01;
    }
    if (frameNumber >= 4250 && frameNumber < 4500) {
        context.fillStyle = `rgba(45, 45, 255, ${opacity})`;
        if (window.innerWidth < 1000) {
            drawTextWithLineBreaks(["Чиний мөрөөдлүүдийг би аажмаар", "ч гэсэн заавал биелүүлнэ."], canvas.width / 2, canvas.height / 2, fontSize, lineHeight);
        } else {
            context.fillText("Чиний мөрөөдлүүдийг би аажмаар ч гэсэн заавал биелүүлнэ.", canvas.width / 2, canvas.height / 2);
        }
        opacity = opacity - 0.01;
    }

    // Final sequence: 4500+
    if (frameNumber >= 4500) {
        context.fillStyle = `rgba(45, 45, 255, ${secondOpacity})`;
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["Will you be my Valentine? <3"], canvas.width / 2, (canvas.height / 2 + 60), fontSize, lineHeight);
        } else {
            context.fillText("Will you be my Valentine? <3", canvas.width / 2, (canvas.height / 2 + 50));
        }
        secondOpacity = secondOpacity + 0.01;
    }

    if (frameNumber >= 4750) {
        responseButtons.classList.remove("hidden");
        // Ensure flex display for buttons
        responseButtons.style.display = "flex";
    }

    // Reset the shadow effect after drawing the text
    context.shadowColor = "transparent";
    context.shadowBlur = 0;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;
}

function draw() {
    context.putImageData(baseFrame, 0, 0);

    drawStars();
    updateStars();
    drawText();

    if (frameNumber < 99999) {
        frameNumber++;
    }
    window.requestAnimationFrame(draw);
}

window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    baseFrame = context.getImageData(0, 0, window.innerWidth, window.innerHeight);
});

window.requestAnimationFrame(draw);
