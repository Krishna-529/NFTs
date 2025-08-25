import React, { useEffect, useState } from "react";
import Item from "./Item";
import { Principal } from "@dfinity/principal";

function Gallery(props) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  function fetchNFTs() {
    try {
      setLoading(true);
      if (props.ids && props.ids.length > 0) {
        const itemComponents = props.ids.map((NFTId) => {
          if (!NFTId || typeof NFTId.toText !== 'function') {
            console.error('Invalid NFT ID:', NFTId);
            return null;
          }
          return (
            <Item id={NFTId} key={NFTId.toText()} role={props.role} />
          );
        }).filter(Boolean);
        
        setItems(itemComponents);
      } else {
        setItems([]);
      }
    } catch (error) {
      console.error('Error fetching NFTs:', error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNFTs();
  }, [props.ids, props.role]); // Add proper dependencies

  if (loading) {
    return (
      <div className="gallery-view">
        <h3 className="makeStyles-title-99 Typography-h3">{props.title}</h3>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="gallery-view">
      <h3 className="makeStyles-title-99 Typography-h3">{props.title}</h3>
      <div className="disGrid-root disGrid-container disGrid-spacing-xs-2">
        <div className="disGrid-root disGrid-item disGrid-grid-xs-12">
          <div className="disGrid-root disGrid-container disGrid-spacing-xs-5 disGrid-justify-content-xs-center">
            {items.length > 0 ? items : <div>No NFTs to display</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Gallery;
