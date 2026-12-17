import yochananUriLogo from '../../assets/yochanan-uri-logo.png'
import SearchBox from './SearchBox.jsx'
import './Header.css'

export default function Header({ search, onSearch }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="#">
          <img src={yochananUriLogo} alt="" width="460" height="434" />
          <span>האתר של אבי</span>
        </a>
        <SearchBox value={search} onChange={onSearch} />
      </div>
    </header>
  )
}
