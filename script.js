let userName = prompt('Enter your name :');
let userOpinion = prompt('Hello !' + userName + ' Do you want to know how mauch days remaining in your birthday ? \nGive answer in yes or no');

console.log('User name :' , userName);
console.log('User opinion :', userOpinion)

if(userOpinion.toLowerCase() == 'yes'){
    let userInput = prompt('Enter your birthday like August 4');
    console.log('Birth date :' ,userInput)

    let currentDate = new Date();
    let currentYear = currentDate.getFullYear();

    console.log(currentYear);
    
    let birthDate = new Date(userInput + ',' + currentYear);

    if (birthDate < currentDate) {
        birthDate = new Date(userInput + ', ' + (currentYear + 1));
    }

    let currentDateMS = currentDate.getTime();
    let birthDateMS = birthDate.getTime();

    console.log('Birthdate MS :',birthDateMS);
    console.log('Currentdate MS :',currentDateMS);

    let difference = birthDateMS - currentDateMS ;
    let daysRemaining = Math.ceil(difference / (1000 * 60 * 60 * 24));

    console.log('Difference ',difference);
    console.log('Days ',daysRemaining);

    alert(`🎉 ${daysRemaining} days remaining in your birthday, ${userName}!`);
    console.log('Days remaining :', daysRemaining);

    let a = document.getElementById('DaysRemaining');
    a.innerHTML = (`🎉 ${daysRemaining} days remaining in your birthday, ${userName}!`)

    let message = 'Thanks for visiting our website.'
    alert(message);
    console.log(message);

}

else{
    let message = 'Thanks for visiting our website.'
    alert(message);
    console.log(message);

    let b = document.getElementById('Alert');
    b.innerHTML = 'Thanks for visiting our website.'
}




