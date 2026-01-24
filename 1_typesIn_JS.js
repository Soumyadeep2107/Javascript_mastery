let AccountNo= 123456;
const AccountName= "John Doe";
var accountID= "Soumyadeep123";
AccountAddress= "Kolkata";
console.log(AccountName);
// use let instead of var due to block scope
if(true){
    let AccountNo= 654321;
    console.log(AccountNo);
}
console.log(AccountNo); // will print 123456 as the outer scope variable is accessed
// AccountName= "Jane Doe"; // This will throw an error as const variables cannot be reassigned
console.log(accountID);
console.log(AccountAddress);
console.table({AccountNo, AccountName, accountID, AccountAddress});// prints all variables in a tabular format

