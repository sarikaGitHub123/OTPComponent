import react, { useRef, useState, useEffect } from "react";

const OTPPage = () => {
  const otpFeilds = 5;
  const [inputArr, setInputArr] = useState(new Array(otpFeilds).fill(""));
  const [disabled, isDisabled] = useState(true);
  const inputRef = useRef([]);
  const onInputChange = (e, index) => {
    if (isNaN(e.target.value)) return;
    const arr = [...inputArr];
    arr[index] = e.target.value;
    setInputArr(arr);
    const otp = arr.join("");
    if (otp.length === otpFeilds) {
      isDisabled(false);
    }
    if (index === otpFeilds - 1) {
      inputRef.current[index]?.blur();
    } else {
      e.target.value && inputRef.current[index + 1]?.focus();
    }
  };
  const onBackHandle = (e, index) => {
    if (e.nativeEvent.key === "Backspace") {
      e.preventDefault();
      const arr = [...inputArr];
      arr[index] = "";
      setInputArr(arr);
      inputRef.current[index - 1]?.focus();
      isDisabled(true);
    }
  };
  const onButtopnClick = ()=>{
    const otp = inputArr.join('')
    console.log("Otp is",otp)
  }
  useEffect(() => {
    inputRef.current[0]?.focus();
  }, []);
  return (
    <div>
      <h2>Its OTP Page</h2>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {inputArr.map((i, index) => (
          <div key={index}>
            <input
              value={i}
              style={{
                height: 50,
                width: 50,
                margin: 10,
              }}
              onChange={(e) => onInputChange(e, index)}
              ref={(input) => (inputRef.current[index] = input)}
              onKeyDown={(e) => onBackHandle(e, index)}
            />
          </div>
        ))}
      </div>
      <button onClick={onButtopnClick} disabled={disabled} style={{ padding: 5 }}>
        Validate OTP
      </button>
    </div>
  );
};

export default OTPPage;
