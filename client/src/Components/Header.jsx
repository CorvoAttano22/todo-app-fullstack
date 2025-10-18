// import React, { useState } from 'react';
import styled from './header.module.css';
import moonSvg from '../assets/Vector.svg';
import sunSvg from '../assets/sun.svg';
import searchIconSvg from '../assets/Vector-search.svg';
import whiteSearchIconSvg from '../assets/Vector-search-white.svg';

const Header = ({
  onSetIsDark,
  isDark,
  search,
  setSearch,
  select,
  setSelect,
}) => {
  return (
    <div
      className={styled.header}
      style={{ color: isDark ? 'var(--white)' : '' }}
    >
      <h1>TODO LIST</h1>
      <Form
        onSetIsDark={onSetIsDark}
        isDark={isDark}
        search={search}
        setSearch={setSearch}
        select={select}
        setSelect={setSelect}
      />
    </div>
  );
};

const Form = ({
  onSetIsDark,
  isDark,
  search,
  setSearch,
  select,
  setSelect,
}) => {
  function handleSearch(e) {
    setSearch(e.target.value);
  }

  function handleSelectChange(e) {
    setSelect(e.target.value);
  }

  return (
    <div className={styled.search}>
      <form>
        <div className={isDark ? styled.darkWrapper : styled.wrapper}>
          <input
            type='search'
            placeholder='Type something here...'
            value={search}
            onChange={handleSearch}
          />
          <img src={isDark ? whiteSearchIconSvg : searchIconSvg} alt='' />
        </div>
        <select value={select} onChange={handleSelectChange}>
          <option value='ALL'>ALL</option>
          <option value='DONE'>DONE</option>
          <option value='ONGOING'>ONGOING</option>
        </select>
      </form>
      <button onClick={() => onSetIsDark((dark) => !dark)}>
        <img src={isDark ? sunSvg : moonSvg} alt='Toggle Theme' />
      </button>
    </div>
  );
};

export default Header;
