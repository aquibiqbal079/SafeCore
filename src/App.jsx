import React from "react";

export default function App() {
  return (
    <div style={{fontFamily:"Arial, sans-serif",padding:"40px",background:"#f3f4f6"}}>
      <div style={{maxWidth:"1200px",margin:"auto"}}>
        <h1 style={{fontSize:"48px",color:"#0f172a"}}>SafeCore</h1>
        <p style={{fontSize:"20px",marginBottom:"30px"}}>Safety in your hand</p>

        <div style={{
          background:"#0f172a",
          color:"white",
          padding:"40px",
          borderRadius:"20px",
          marginBottom:"30px"
        }}>
          <h2 style={{fontSize:"36px"}}>Industrial Safety Documents & Resources</h2>
          <p style={{marginTop:"15px",lineHeight:"1.7"}}>
            Professional editable safety documents, dashboards, trackers,
            CSMS audit files, JHA, HIRA and toolbox talks.
          </p>
        </div>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
          gap:"20px"
        }}>
          {[
            ["CSMS Audit Kit","₹999"],
            ["Dashboard Bundle","₹699"],
            ["JHA & HIRA Pack","₹799"],
            ["Toolbox Talk Library","₹299"]
          ].map((item,index)=>(
            <div key={index} style={{
              background:"white",
              padding:"25px",
              borderRadius:"20px",
              boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
            }}>
              <h3 style={{fontSize:"24px"}}>{item[0]}</h3>
              <p style={{fontSize:"28px",fontWeight:"bold",margin:"15px 0"}}>{item[1]}</p>
              <button style={{
                background:"#0f172a",
                color:"white",
                border:"none",
                padding:"12px 20px",
                borderRadius:"10px",
                cursor:"pointer"
              }}>
                Buy Now
              </button>
            </div>
          ))}
        </div>

        <div style={{
          marginTop:"50px",
          textAlign:"center",
          padding:"30px",
          background:"white",
          borderRadius:"20px"
        }}>
          <h2>Contact</h2>
          <p>Email: safecorehub@gmail.com</p>
          <p>Telegram: @SafeCoreOfficial</p>
        </div>
      </div>
    </div>
  );
      }
