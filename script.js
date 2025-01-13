const movies = ['The Godfather' , 'The Shawshank Redemption ' , 'The Dark Knight' , 'Pulp Fiction' ,
                'Forrest Gump' , 'The Matrix','Titanic ' , 'Jurassic Park' , 'Inception' ,
                'The Silence of the Lambs' , 'Casablanca' , 'Gone with the Wind' , 'Avatar' ,
                'The Shining' , 'Fight Club' , 'The Wizard of Oz' , 'Goodfellas' , 'The Sound of Music' , 
                'Jaws' , 'The Lion King' , 'The Terminator' , 'The Social Network' , 'Gladiator' ,
                'The Breakfast Club' , 'Braveheart' , 'Back to the Future' , 'Raiders of the Lost Ark' ,
                'The Graduate' , 'The Pianist' , 'The Departed' , 'The Great Gatsby' , 'A Clockwork Orange' ,
                'The Green Mile' , 'Shawshank Redemption', 'The terminal'];

const words = ['apple', 'banana', 'computer','elephant','guitar','happiness','jazz','kangaroo','laughter',
               'mountain','ocean','penguin','rainbow','sunflower','telephone','umbrella','victory',
               'waterfall','yellow','architecture','butterfly','candle','diamond','enigma','flamingo',
               'giraffe','harmony','island','jungle','koala','lighthouse','magnificent','orchestra',
               'paradise','rhythm'];
                  
const countries = ['United States', 'Canada', 'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 
                   'Russia', 'China', 'Japan', 'India', 'Brazil', 'Mexico', 'Argentina', 'Australia', 
                   'South Africa', 'Nigeria', 'Egypt', 'Kenya', 'Morocco', 'Saudi Arabia', 'Turkey', 
                   'Iran', 'Iraq', 'Palestine', 'South Korea', 'North Korea', 'Indonesia', 'Thailand', 
                   'Vietnam', 'Pakistan', 'Bangladesh', 'Afghanistan', 'Greece','Mauritania', 
                   'Sweden', 'Norway', 'New Zealand', 'Switzerland', 'Netherlands'];

const fruitsAndVegetables = ['Apple', 'Banana', 'Orange', 'Strawberry', 'Grapes', 'Watermelon', 'Pineapple',
                             'Mango', 'Kiwi', 'Blueberry', 'Peach', 'Plum', 'Pear', 'Cherry', 'Lemon', 
                             'Lime', 'Avocado', 'Grapefruit', 'Pomegranate', 'Raspberry', 'Blackberry', 
                             'Cucumber', 'Tomato', 'Carrot', 'Broccoli', 'Spinach', 'Kale', 'Lettuce', 
                             'Bell Pepper', 'Cabbage', 'Cauliflower', 'Zucchini', 'Sweet Potato', 'Potato',
                             'Onion', 'Garlic', 'Ginger', 'Asparagus', 'Brussels Sprouts', 'Eggplant'];


var question;

function choice(el) {
    let groupe;
    if(el.value === '1'){
        groupe = words;
    }else if(el.value === '2'){
        groupe = movies;
    }else if(el.value === '3'){
        groupe = countries;
    }else if(el.value === '4'){
        groupe = fruitsAndVegetables;
    }
    
    document.getElementById("groupe").disabled = true;
    index = Math.floor(Math.random()*groupe.length);
    question = groupe[index];
    console.log(question); 

    elment = document.createElement('div');
    elment.setAttribute('class', 'b');

    for (let i = 0; i  < question.length; i++) {
        document.getElementsByClassName("word")[0].appendChild(elment.cloneNode(true));

    }
    for (let i = 0; i < question.length; i++) {
        if(question[i] === ' '){
        document.getElementsByClassName("b")[i].style.visibility = 'hidden';
    }
    }
       
}


var life = 6;

function add(letter,el){
    question = question.toUpperCase();
    let isThere = false;
    el.onclick = '';
    el.style.color = 'gray';
    for (let i = 0; i < question.length; i++) {
        if(question[i] === ' '){
            document.getElementsByClassName("b")[i].innerHTML = question[i]; 
            continue;
        }
        if(letter === question[i]){
            isThere = true;
            console.log(question[i]);
            document.getElementsByClassName("b")[i].innerHTML = question[i]; 

        }        
}
    lives(isThere);
}

function lives(isThere){
    if(isThere == false){
        life -= 1;
        }
    switch (life) {
        case 5:
            document.getElementById("head").style.visibility = "visible";
            break;
        case 4:
            document.getElementById("head").style.visibility = "visible";
            document.getElementById("body").style.visibility = "visible";
            break;
        case 3:
            document.getElementById("head").style.visibility = "visible";
            document.getElementById("body").style.visibility = "visible";
            document.getElementById("larm").style.visibility = "visible";
            break;
        case 2:
            document.getElementById("head").style.visibility = "visible";
            document.getElementById("body").style.visibility = "visible";
            document.getElementById("larm").style.visibility = "visible";
            document.getElementById("rarm").style.visibility = "visible";
            break;
        case 1:
            document.getElementById("head").style.visibility = "visible";
            document.getElementById("body").style.visibility = "visible";
            document.getElementById("larm").style.visibility = "visible";
            document.getElementById("rarm").style.visibility = "visible";
            document.getElementById("lleg").style.visibility = "visible";
            break;
        case 0:
            document.getElementById("head").style.visibility = "visible";
            document.getElementById("body").style.visibility = "visible";
            document.getElementById("larm").style.visibility = "visible";
            document.getElementById("rarm").style.visibility = "visible";
            document.getElementById("rleg").style.visibility = "visible";
            document.getElementById("lleg").style.visibility = "visible";
            break;
        default:
        // Block of code to be executed if no case matches
    }
    result(life);
    console.log(life);
    
}


function reset(){
    window.location.reload();
}

function isDone(){
    let tab = document.getElementsByClassName("b");
    let done = true;
    for (let i = 0 ; i < tab.length ; i++) {
        if(tab[i].innerHTML === ""){
            done = false;
            break;
        }
        
    }
    return done;
}

function result(life){
    done = isDone();
    if(life === 0 && !done){
        document.getElementById("popup").innerHTML = "<p id='verdict'>YOU LOST! &#128542; <span id='smalletext'>&nbsp The answer is : " + question.charAt(0).toUpperCase() + question.slice(1).toLowerCase() + "</span></p>" + "<img src='not_judging.gif' alt='No judging' id='GJ'>" + "<button id='ok' onclick='reset()'> NOOOO! </button> <button id='ok' onclick='reset()'> K. </button>";
        document.getElementById("popup").style.visibility = 'visible';
    }else if(life > 0 && done){
        document.getElementById("popup").innerHTML = "<p id='verdict'>&#x1F389; YOU WON! &#x1F389; </p>" + "<img src='leo-celebrate-gif.webp' alt='good job!' id='GJ'>"  + "<button id='ok' onclick='reset()'> Yaaaay!!! </button> <button id='ok' onclick='reset()'> K. </button>"; 
        document.getElementById("popup").style.visibility = 'visible';

    }
    
}