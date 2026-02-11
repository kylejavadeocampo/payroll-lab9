const nameInput = document.getElementById('empName')
const hoursInput = document.getElementById('hours')
const rateInput = document.getElementById('rate')
const taxInput = document.getElementById('tax')
const deductionInput = document.getElementById('otherDed')

const sumEmployees = document.getElementById('sumEmployees')
const sumGross = document.getElementById('sumGross')
const sumDed = document.getElementById('sumDed')
const sumNet = document.getElementById('sumNet')

const submit = document.getElementById('submitBtn')
const reset = document.getElementById('resetBtn')
const tform = document.getElementById('payrollForm')
const tbody = document.getElementById('payrollTbody')
const clearAllBtn = document.getElementById('clearAllBtn')
const resetbtn = document.getElementById('resetBtn')



const output = document.getElementById('output')

submit.addEventListener("click", function(e) {
  e.preventDefault()
  let name = nameInput.value
  let hours =  Number(hoursInput.value)
  let rate = Number(rateInput.value)
  let tax = Number(taxInput.value)
  let deduction = Number(deductionInput.value)

  let gross = hours * rate
  let taxDeduction = gross * (tax / 100)
  let netPay = gross - taxDeduction - deduction
  let table = tbody

  if (name === '' || hours <= 0 || rate <= 0) {
    return alert('Please fill in all required fields with valid values.')
  }

  var row = table.insertRow(-1)
  row.insertCell(0).textContent = table.rows.length

  row.insertCell(1).textContent = name
  row.insertCell(2).textContent = parseFloat(hours).toFixed(2)
  row.insertCell(3).textContent = "₱" + parseFloat(rate).toFixed(2)

  row.insertCell(4).textContent = "₱" + parseFloat(gross).toFixed(2)
  row.insertCell(5).textContent = "₱" + parseFloat(taxDeduction).toFixed(2)
  row.insertCell(6).textContent = "₱" + parseFloat(deduction).toFixed(2)
  row.insertCell(7).textContent = "₱" + parseFloat(netPay).toFixed(2)

    const actionCell = row.insertCell(8)
    const delBtn = document.createElement('button')
    delBtn.type = 'button'
    delBtn.className = 'secondary'
    delBtn.textContent = 'Delete'
    delBtn.addEventListener('click', function() {
        row.remove()
        updateMetrics()
    })
    actionCell.appendChild(delBtn)

  updateMetrics()
  resetForm()
});

resetbtn.addEventListener('click', function() {
    resetForm()
});

function resetForm() {
    nameInput.value = ''
    hoursInput.value = ''
    rateInput.value = ''
    taxInput.value = '10'
    deductionInput.value = '0'
}

function updateMetrics() {
    let table = tbody
    var row = tbody.rows
    
    totalGross = 0
    totalDeduction = 0
    totalNet = 0
    
    for (let i = 0; i < table.rows.length; i++) {
        const cells = row[i].cells
        // renumber first column after any row removals
        row[i].cells[0].textContent = i + 1
        totalGross += parseFloat(cells[4].textContent.slice(1))
        totalDeduction += (parseFloat(cells[5].textContent.slice(1)) + parseFloat(cells[6].textContent.slice(1)))
        totalNet += parseFloat(cells[7].textContent.slice(1))
    }

    sumEmployees.textContent = table.rows.length
    sumGross.textContent = moneyFormat(totalGross)
    sumDed.textContent = moneyFormat(totalDeduction)
    sumNet.textContent = moneyFormat(totalNet)
    
}

function moneyFormat(value) {
    return "₱" + value.toFixed(2)
}

if (clearAllBtn) {
    clearAllBtn.addEventListener('click', function() {
        tbody.innerHTML = ''
        updateMetrics()
    })
}