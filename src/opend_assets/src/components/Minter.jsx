import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { opend } from "../../../declarations/opend";
import { Principal } from "@dfinity/principal";
import Item from "./Item";

function Minter() {
  const { register, handleSubmit } = useForm();
  const [nftPrincipal, setNFTPrincipal] = useState("");
  const [loaderHidden, setLoaderHidden] = useState(true);

  async function onSubmit(data) {
    setLoaderHidden(false);
    const name = data.name;
    const image = data.image[0];
    const imageArray = await image.arrayBuffer();
    const imageByteData = [...new Uint8Array(imageArray)];
    
    try {
      const newNFTID = await opend.mint(imageByteData, name);
      console.log(newNFTID.toText());
      setNFTPrincipal(newNFTID);
    } catch (error) {
      console.error("Minting failed:", error);
    }
    setLoaderHidden(true);
  }

  if (nftPrincipal == "") {
    return (
      <div className="minter-container">
        <div hidden={loaderHidden} className="lds-ellipsis">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <h3 className="makeStyles-title-99 Typography-h3 form-Typography-gutterBottom">
          Create NFT
        </h3>
        <h6 className="form-Typography-root makeStyles-subhead-102 form-Typography-subtitle1 form-Typography-gutterBottom">
          Upload Image
        </h6>
        <form className="minter-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <input
              {...register("image", { required: true })}
              className="form-control"
              type="file"
              accept="image/x-png,image/jpeg,image/gif,image/svg+xml,image/webp"
            />
          </div>
          <div className="form-group">
            <input
              {...register("name", { required: true })}
              className="form-control"
              placeholder="Collection Name"
              type="text"
            />
          </div>
          <div className="form-group">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!loaderHidden}
            >
              Mint NFT
            </button>
          </div>
        </form>
      </div>
    );
  } else {
    return (
      <div className="minter-container">
        <h3>Minted!</h3>
        <div className="horizontal-center">
          <Item id={nftPrincipal} role="collection" />
        </div>
      </div>
    );
  }
}

export default Minter;
