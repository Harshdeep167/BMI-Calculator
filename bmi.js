const form = document.getElementById('bmiForm');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const weight = parseInt(document.querySelector('#weight').value);
    const height = parseInt(document.querySelector('#height').value);
    const result = document.querySelector('#result');

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        result.innerHTML = `Please enter valid positive numbers for weight and height.`;
    }   
    else{
        const bmi = weight / ((height/100) ** 2);
        result.innerHTML = `Your BMI is: ${bmi.toFixed(2)}`;
        if(bmi < 18.5){
            result.innerHTML += `<br>You are underweight.`;
        }
        else if(bmi >= 18.5 && bmi < 24.9){
            result.innerHTML += `<br>You have a normal weight.`;
        }
        else if(bmi >= 25 && bmi < 29.9){
            result.innerHTML += `<br>You are overweight.`;
        }
        else{
            result.innerHTML += `<br>You are obese.`;
        }
    }
})    