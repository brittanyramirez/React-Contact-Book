import React, { Component } from "react";

class BasicInfo extends Component {
  render() {
  const { name, phone, dob } = this.props.person;

  return (
    <div className="contact-card">
      <h2 className="contact-name">{name}</h2>
      <p className="contact-line"><span>📞</span> {phone}</p>
      <p className="contact-line"><span>🎂</span> {dob}</p>
    </div>
  );
  }
}

export default BasicInfo;
