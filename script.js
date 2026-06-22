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
