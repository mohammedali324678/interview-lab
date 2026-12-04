def calculate_metrics(y_true,y_pred):
    tp=fp=tn=fn=0
    for actual, prediction in zip(y_true,y_pred):
        if actual==0 and prediction==0:
            tn+=1
        elif actual==0 and prediction==1:
            fp+=1
        elif actual==1 and prediction==0:
            fn+=1
        else:
            tp+=1
    accuracy = (tp + tn) / len(y_true)
    precision = tp / (tp + fp) if (tp + fp) > 0 else 0
    recall = tp / (tp + fn) if (tp + fn) > 0 else 0
    f1 = (2 * precision * recall) / (precision + recall) if (precision + recall) > 0 else 0

    print("TP:", tp)
    print("TN:", tn)
    print("FP:", fp)
    print("FN:", fn)

    print("Accuracy:", round(accuracy, 2))
    print("Precision:", round(precision, 2))
    print("Recall:", round(recall, 2))
    print("F1 Score:", round(f1, 2))
y_true = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0]
y_pred = [1, 0, 0, 1, 1, 0, 1, 0, 0, 0]

calculate_metrics(y_true, y_pred)
print("\nTest 2: Perfect Model")
calculate_metrics(y_true, y_true)

print("\nTest 3: All Negative Predictions")
calculate_metrics(y_true, [0] * 10)