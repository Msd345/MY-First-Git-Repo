/*finding the average
const avko=(97+105+110)/3;
const avdol=(97+107+123)/3;
console.log(avko,avdol);
if(avko>avdol){
    console.log('kovalas win the tropy');
}
else {
    console.log('dolpins win the tropy')
}*/
 
// checking conditions
const avko=(97+105+90)/3;
const avdol=(97+107+90)/3;
console.log(avko,avdol);
if(avko>avdol && avko>=100){
    console.log('kovalas win the tropy');
}
else if(avdol>avko && avdol>=100){
    console.log('dolpins win the tropy');
}
else if(avko>=100 && avdol>=100 && avko===avdol){
    console.log('both wins the tropy🏆🏆')
}
else{
    console.log('no one  wins the tropy')
}

