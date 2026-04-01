export function passwordService(passwordLength: number){
    let password:string = ''
    
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%&*()-_=+';

    const allCharacters = lowercase + uppercase + numbers + symbols;

    for(let i = 0; i < passwordLength; i++){
        password += allCharacters.charAt(Math.floor(Math.random() * allCharacters.length))
    }

    return password
}