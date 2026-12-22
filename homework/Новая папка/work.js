
const grades = [5, 8, 10, 7, 9, 6];

console.log("Оцінки студента:");

for (let i = 0; i < grades.length; i++) {
    console.log(grades[i]);
}

console.log("Кількість оцінок:", grades.length);

function calculateAverage(grades) {
    let sum = 0;

    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }

    return sum / grades.length;
}

function findMaxGrade(grades) {
    let max = grades[0];

    for (let i = 0; i < grades.length; i++) {
        if (grades[i] > max) {
            max = grades[i];
        }
    }

    return max;
}

function countHighGrades(grades) {
    let count = 0;

    for (let i = 0; i < grades.length; i++) {
        if (grades[i] >= 10) {
            count++;
        }
    }

    return count;
}

function showResults(grades) {
    console.log("АНАЛІЗ ОЦІНОК");

    console.log("Оцінки студента:", grades.join(", "));
    console.log("Кількість оцінок:", grades.length);
    console.log("Середній бал:", calculateAverage(grades));
    console.log("Найвища оцінка:", findMaxGrade(grades));
    console.log("Кількість високих оцінок:", countHighGrades(grades));

}

showResults(grades);
