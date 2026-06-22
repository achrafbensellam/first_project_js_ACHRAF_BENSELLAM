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