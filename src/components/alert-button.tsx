"use client";

function AlertButton() {
  return (
    <button
      onClick={() => alert("I am a client component.")}
      className="bg-black text-white font-bold py-2 rounded-md w-full my-10 border"
    >
      Click for alert
    </button>
  );
}

export default AlertButton;
