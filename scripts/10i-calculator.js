const result = document.querySelector('.result');
     let calculation = localStorage.getItem('calculation') || '';

      function updateCalculation(value) {
        calculation += value;
        result.textContent = `${calculation}`;
        localStorage.setItem('calculation', calculation);
      }

      // Optional: you can also create a function in order
      // to reuse this code.
      function saveCalculation() {
        localStorage.setItem('calculation', calculation);
      }