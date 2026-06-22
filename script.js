// *==================start besmillah==============================
let users = []
while (true) {
    let user = prompt('----------welcome------------ \n for signing up tap : 1 \n for logging in tap : 2 \n to change your password tap :3 \n to cancel tap : exite');
    if (user === 'exite') {
        break
    }
    if (user == 1) {
        // fullName()
        // email()
        // age()
        // password()
        let Name = fullName();
        if (!Name) continue; 
        let Email = email();
        if(!Email) continue;
        let Age = age();
        if(!Age) continue;
        let Password = password();
        if (!Password) continue;
        let data ={
            FullName:Name ,
             Email:Email ,
              Age:Age ,
              Password:Password,
              blance:500,
              loan:[],
              islogedin:false,
              Investisment:[],
              history:[]
            }
        users.push(data)
    }
    if (user == 2) {
        let log =loggingEmail();
        if (!log) continue;
    }
    if (user == 3) {
       let change = changingPassword();
       if (! change) continue;
    }
}
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function fullName() {
    let name = prompt('please enter your name');
    if (name === 'exite') {
        return
    }
    if (name.startsWith(' ') || name.endsWith(' ')) {
        name = name.trim()
        console.log(name);

    }
    let result = name.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1).toLocaleLowerCase()).join(" ");
    console.log(result);
    if (name.length < 5 ) {
        alert('too short try again');
       return;

    }else if( !/^[a-z A-Z]+$/.test(name)){
            alert('includes 123 @#')
            return
        }
    else {
        //  users.push(result)
        return result

     }


}
console.log(users);
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function email() {
    let email= prompt('Enter you email ');
    if (email === 'exite') {
        return
    }
    let space =  email.replaceAll(" ","").toLocaleLowerCase();
    let uniqueemail= users.find(element=>element.Email === space)
    if (uniqueemail) {
        alert('already existe')
        return
    }
    // if (email.startsWith(' ') || email.endsWith(' ') || email.includes(' ')) {
    //     let space =  email.replaceAll(" ","");
    //     // console.log(space);
        
    //     let lowwercase = space.toLocaleLowerCase()
    //     console.log(lowwercase);
    // }
    let arobs = space.indexOf('@');
    let point = space.indexOf('.');
    if (space.length < 10 || !space.includes('@') || !space.includes('.')|| arobs<= 0 || point<= arobs+1 || point === space.length-1) {
        // if (arobs<= 0 || point<= arobs+1 || point === space.length-1) {
            
        // }
        alert('lahyawdi')
        return;
    }else{
        // users.push(space)
        return space;
    }
    // console.log(space);
   
     
}
 
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function age() {
    let age = prompt('how old are you');
    if (age === 'exite') {
        return
    }
    let numSpace = age.replaceAll(' ','')
    let isanumber =/^\d+$/.test(numSpace); 
    if (!numSpace === isanumber || numSpace.length >= 3 || numSpace == 0 || numSpace < 18) {
        alert('nooooooooooooo')
        return
    }else{
        // users.push(numSpace)
        return numSpace
    }
    // console.log(numSpace);
    
}
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function password() {
    let password = prompt('create your password');
    if (password === 'exite') {
        return
    }
    let spac = password.trim()
    let symbole = ["@", "#", "-", "+", "*", "/"];
    let requiredSym = symbole.some(Element=>spac.includes(Element))
    ;
    
    if (spac.includes(' ')|| !requiredSym || spac.length <7) {
        // let spacing = password.replaceAll(' ','')
        alert('wa la la')
        return
    }else{
        // users.push(spac)
       let confirmation= prompt('confirme your password');
       if (spac == confirmation) {
        // users.push(spac)
        return spac
       }else{
        alert('axkadir aw')
        return
       }
    }
}
// console.log(users);
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// =============================================
//*login
// =============================================
function loggingEmail() {
    let youremail = prompt('enter your email ')
    let checkemail = users.find(element=>element.Email === youremail)
    if (checkemail) {
        alert('correct email')
    }
    else{
        alert('not existe')
        return
    }
    let yourpassword = prompt('enter your password');
    let checkpassword = users.find( element=>element.Password === yourpassword )
    if (checkpassword === checkemail) {
        alert('log')
        checkemail.islogedin =true;
    }else{
        alert('incorrect')
        return
    }
    if ( checkemail.islogedin === true && checkemail.loan[0]>0) {
    
    let nisba2 = checkemail.loan[0] * 0.10;
       let his1= checkemail.loan[0] -= nisba2
       let his2= checkemail.blance -=nisba2
        checkemail.history.push(`kridi loan ${his1}`)
        checkemail.history.push(`kridi balance ${his2}`)
        
        if (checkemail.loan[0] == 0) {
            alert('loan finished')
        }
    }
    if (checkemail.islogedin === true) {

          let istithmar = checkemail.Investisment[0] * 0.20;
          let istithmar2 = checkemail.Investisment[0] * 1.20 ;
          if (istithmar) {
              let total= checkemail.blance += istithmar
              checkemail.history.push(`investisment${total}`)
            if (total == istithmar2) {
                checkemail.Investisment[0] = 0
                alert('investesment finished')
            }
          }
    }
    while (true) {
    let info = prompt(`welcome your balance amount is : ${checkemail.blance} MAD
        logout tap : 1
       Withdraw Money tap : 2 
       Deposit Money tap : 3
       Take a Loan tap : 4
       Invest tap : 5
       History tap : 6`)
    if (info == 1) {
        checkemail.islogedin = false;
        break
    }
    if (info == 2) {
        Withdraw();
        if(!Withdraw) continue;
    }
    if (info == 3) {
        Deposit()
        if (!Deposit)continue;
    }
    if (info == 4) {
        loan()
    }
    if (info == 5) {
        Invest();
    }
    if (info == 6) {
        let datahistory = checkemail.history.join('\n')
        alert(`transaction history : 
            ${datahistory}`)
    }
    }
// ===========
  function Withdraw() {
        let Withdrawmoney =Number(prompt('ktab xhal baghi thaz')) 
    if (checkemail.blance >= Withdrawmoney) {
       let sahb = checkemail.blance-=Withdrawmoney
                  checkemail.history.push(`withdraw${sahb}`)
    }else{
        alert('la mamslkanix')
    }
}
// ===========
function Deposit() {
    let Depositmoney=Number(prompt ('hat li 3endak ')) 
    if (checkemail) {
        if (Depositmoney <= 1000) {
          let ida3=  checkemail.blance += Depositmoney
            checkemail.history.push(`deposit${ida3}`)
        }else{
            alert('bzaf')
        }
    }else{
        alert('hbes')
    }
}
// ==========
function loan() {
    // let checkemail = users.find(element=>element.loan === youremail)
    let nisba = checkemail.blance * 0.20;
    let  takeloan = Number(prompt(`loan up to : ${nisba} DH`))
    if (checkemail.blance >= takeloan) {
        checkemail.blance += nisba;
        checkemail.loan.push(nisba)
    }
    
    
}
// ==============
function Invest() {
    let investisment = Number(prompt('amout to invest'))
    if (investisment<= checkemail.blance) {
        checkemail.blance -= investisment;
        checkemail.Investisment.push(investisment)
    }
}

}
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function changingPassword() {
    let changeyourPassword = prompt('change your password via email');
    let changepass = users.find(element=>element.Email ===changeyourPassword)
    if (changepass) {
       let newpass = prompt('your new password')
       let removespacing = newpass.trim()
       let symbole = ["@", "#", "-", "+", "*", "/"];
        let requiredSym = symbole.some(Element=>removespacing.includes(Element))

        
       if (removespacing.includes(' ') || !requiredSym || removespacing.length<7) {
        alert('weak password')
       }else{
          let confirmeyournewpass = prompt('confirme your password')
       if (newpass === confirmeyournewpass) {
        changepass.Password = confirmeyournewpass
        alert('password changed')
       }else{
        alert('not the same')
       }
       }

    }else{
        alert('wrong email')
    }
}
