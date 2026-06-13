window.onload = function(){
    var x = document.getElementById("chkCounting")
    x.defaultChecked=true
    
}

 

function getInput(){
    var n = document.getElementById("myText").value;
    return n;
}


function getPrimes(n){
    
    if (isNaN(n)){
        return;
    }
    
    var numbers = []
    var upperLimit = Math.ceil(Math.sqrt(n))
    //Extract primes
    var i = 2
    while(i <= upperLimit) {
        while(n%i===0){ 
            numbers.push(i);       //If number is true, then it is prime
            // Update value and reset
            n=Math.floor(n/i)
            upperLimit=Math.ceil(Math.sqrt(n))
            i=2
            if(n===1) break
        } 
        i++
    }
    
    numbers.push(n)
    return numbers
}


function factorize(n){
    n = getInput();     //Get input 
    if (isNaN(n)){
        return;
    }
    var numbers = getPrimes(n)
     
    //Prepare output 
    var output = "Factors:"+"<br>";
    if(numbers.length===1) 
        output += 'Number is prime '
    else {
        for (var i = 0; i < numbers.length; i++) { 
            output += numbers[i] + " ";      //Concatenate  
        }  
    }
    
    document.getElementById("result").innerHTML = output;       //Output

    return numbers;
}

// Sieve of Eratosthenes
function countPrimes(n){
    var upperLimit = Math.ceil(Math.sqrt(n));          //Square root n
    var myNumbers = [];     //Array with n elements
    var myPrimes = [];
    for(var i = 0; i<=n;i++){
        myNumbers.push(true); 
    }
    // Cross out every ith number
    for (var i = 2; i <= upperLimit; i++) {   
        if(myNumbers[i]){
            for (var j = i*2; j <= n; j += i){
                myNumbers[j] = false; 
            } 
        }   
    } 
    //Extract primes
    for (var i = 2; i < myNumbers.length; i++) {
        if(myNumbers[i]){
            myPrimes.push(i);       //If number is true, then it is prime
        } 
    }
    
     
    return myPrimes
}


function findPrimes(){
    n = getInput();     //Get input 
    if (isNaN(n)){
        return;
    }
    
    var myPrimes=countPrimes(n)
    
    var checkbox = document.getElementById("chkCounting")
    if(checkbox.checked){
        var output = "Counting Function: "+myPrimes.length+"<br>";
    }else{
        
        //Prepare output
        var output = "Counting Function: "+myPrimes.length+"<br>";
        for (var i = 0; i < myPrimes.length; i++) {
            output += myPrimes[i] + ", ";      //Concatenate  
        } 
    }
    document.getElementById("result").innerHTML = output;       //Output
    
 
    return myPrimes;
}


function myTwinPrimes(){
    var primes = findPrimes();        //Returns primes numbers
    if(!primes){        //Checks if undefined
        return;
    }
    var twins = [];
    for (var i = 0; i < primes.length - 1; i++) {
        var p1 = primes[i];     //First prime
        var p2 = primes[i + 1]; //Next prime

        if (p2 - p1 == 2) {     //Check if they are twins
            twins.push(p1);
            twins.push(p2);
        }
    }

    var output = "";        //Prepare output
    for (var i = 0; i < twins.length; i++) {
        output = output + twins[i] + " ";      //Concatenate 
        if (i % 2 == 1 ) {
            output = output + " | ";
        } 
    }
    document.getElementById("result").innerHTML = output;       //Output
}

