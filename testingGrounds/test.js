console.log(sessionStorage)

let testOBJ = {}

document.getElementById('testIn').addEventListener('input', () => {
    testOBJ.text = document.getElementById('testIn').value;
    sessionStorage.setItem('testOBJ', JSON.stringify(testOBJ));
    console.log(sessionStorage);
    console.table(JSON.parse(sessionStorage.getItem('testOBJ')));
});