# Classification Metrics from Scratch

## Objective
Implement binary classification evaluation metrics without using external machine learning libraries.

## Technologies
- Python

## Metrics Implemented
- Confusion Matrix Counts
- Accuracy
- Precision
- Recall
- F1 Score

## Formulas
- Accuracy = (TP + TN) / Total
- Precision = TP / (TP + FP)
- Recall = TP / (TP + FN)
- F1 Score = 2 * Precision * Recall / (Precision + Recall)

## How to Run

```bash
python metrics.py
```

## Sample Output

```text
TP: 3
TN: 4
FP: 1
FN: 2
Accuracy: 0.7
Precision: 0.75
Recall: 0.6
F1 Score: 0.67
```

## Test Cases
- Normal classification predictions
- Perfect predictions
- All-negative predictions

## Interview Trap
Accuracy can be misleading for imbalanced datasets.
Precision, recall and F1-score provide additional information about model performance.

## What I Learned
- Confusion matrix calculations
- Classification evaluation
- Handling division by zero
- Implementing ML metrics without external libraries