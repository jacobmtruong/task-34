import React, { Component } from "react";

class Header extends Component {
  render() {
    return (
      <header className="navbar navbar-expand-lg app-navbar sticky-top">
        <div className="container">
          <a className="navbar-brand app-brand" href="#top">
            <span className="brand-dot"></span>
            {this.props.title}
          </a>

          <div className="d-none d-md-flex gap-3 align-items-center nav-pills-mini">
            <span>Props</span>
            <span>Components</span>
            <span>Atomic Design</span>
          </div>
        </div>
      </header>
    );
  }
}

export default Header;
