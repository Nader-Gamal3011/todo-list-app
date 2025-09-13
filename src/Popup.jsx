import { useState, useEffect } from "react";

export default function Popup({ checkedToDisplay, popupInfo, sureEdit, cancelEdit }) {
    const [inputsValue, setInputsValue] = useState({
        titleInputValue: "",
        descriptionInputValue: "",
    });

    useEffect(() => {
        if (checkedToDisplay && popupInfo) {
            setInputsValue({
                titleInputValue: popupInfo.title,
                descriptionInputValue: popupInfo.description,
            });
        }
    }, [checkedToDisplay, popupInfo]);

    if (!checkedToDisplay) return null;

    return (
        <div className="overlay">
            <div className="popup">
                <form>
                    <label>تعديل عنوان المهمه</label>
                    <input
                        type="text"
                        value={inputsValue.titleInputValue}
                        onChange={(event) =>
                            setInputsValue({
                                ...inputsValue,
                                titleInputValue: event.target.value,
                            })
                        }
                    />

                    <label>تعديل وصف المهمه</label>
                    <input
                        type="text"
                        value={inputsValue.descriptionInputValue}
                        onChange={(event) =>
                            setInputsValue({
                                ...inputsValue,
                                descriptionInputValue: event.target.value,
                            })
                        }
                    />

                    <div className="btns">
                        <button type="button" className="btn btn-primary" onClick={
                            () => {
                                sureEdit(inputsValue, popupInfo.id);
                            }
                        }>
                            أضافه
                        </button>
                        <button type="button" className="btn btn-danger" onClick={
                            () => {
                                cancelEdit();
                            }
                        }>
                            ألغاء
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
