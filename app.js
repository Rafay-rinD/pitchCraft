        const inputValue = document.getElementById("test");
        const myResult = document.getElementById("result").innerText;
        const API_KEY = 'AIzaSyAo8CBCnaAhapf90k5y0LZ1Ck9GaefZHCw';
        const handleSubmit = () => {
        axios.post('https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash-latest:generateContent?key=YOUR_API_KEY', {text: myResult}, {
  headers: {
    'Content-Type': 'application/json'
  }
})
  .then(function (response) {
    console.log(response);
  })
  .catch(function (error) {
    console.log(error);
  })
}