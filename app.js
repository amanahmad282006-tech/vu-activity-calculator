function calculateVUScore() {
    // 1. Fetch element references from the user interface
    const midObt = parseFloat(document.getElementById('midObtained').value);
    const midTot = parseFloat(document.getElementById('midTotal').value);
    const actObt = parseFloat(document.getElementById('actObtained').value);
    const actTot = parseFloat(document.getElementById('actTotal').value);
    const resultBox = document.getElementById('resultBox');

    // 2. Simple Data Validation
    if (isNaN(midObt) || isNaN(midTot) || isNaN(actObt) || isNaN(actTot)) {
        alert("Please enter valid numbers in all fields.");
        return;
    }
    if (midObt > midTot || actObt > actTot) {
        alert("Obtained marks cannot be higher than Total marks!");
        return;
    }

    // 3. Compute Weighted Scores (Each maps to 20% of final grade)
    const midWeighted = (midObt / midTot) * 20;
    const actWeighted = (actObt / actTot) * 20;
    const totalFormativeScore = midWeighted + actWeighted;

    // 4. Update Numbers inside the HTML Document View
    document.getElementById('midContribution').innerText = midWeighted.toFixed(2);
    document.getElementById('actContribution').innerText = actWeighted.toFixed(2);
    document.getElementById('totalFormative').innerText = totalFormativeScore.toFixed(2);

    // 5. Evaluate the Strict VU 20% Passing Threshold (Need min 8 points out of 40)
    const statusBadge = document.getElementById('statusBadge');
    const statusMessage = document.getElementById('statusMessage');

    resultBox.classList.remove('hidden', 'pass', 'fail');

    if (totalFormativeScore >= 8.0) {
        // Passed Condition
        resultBox.classList.add('pass');
        statusBadge.innerText = "PASSED (Safe for Finals)";
        statusMessage.innerText = `Great! You secured ${totalFormativeScore.toFixed(2)} out of 40 weighted points, which satisfies the 20% minimum entry bar (8.0 points). You are cleared to proceed safely into the Final Term Exam.`;
    } else {
        // Failed Condition
        resultBox.classList.add('fail');
        statusBadge.innerText = "WARNING: DROPPED BELOW CRITERIA";
        statusMessage.innerText = `Alert: Your combined score of ${totalFormativeScore.toFixed(2)} out of 40 falls short of the required 20% threshold (8.0 points). You must achieve an exceptional performance adjustments or check with your instructor regarding passing eligibility.`;
    }
}