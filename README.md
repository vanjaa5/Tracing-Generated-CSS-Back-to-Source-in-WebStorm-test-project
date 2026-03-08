Delicious food shop
  A small project built using Vite and SCSS, meant to show conversion from SCSS to CSS using Sass, as well as bundling of the newly converted CSS code using Vite.

Steup and run
  When downlaoding files first we need to open the terminal and cd to the folder containg the project and run npm install to to download needed dependencies.
  To start the site localy we need to run npm run dev and open the given link  http://localhost:... . This will start a live server and show the page in your chosen browser localy.
  If you want to produce the final built files we run npm run build this will create the dist file with the converted, bundeled CSS and JS files as well as the source map pointing back to the original code.
  Note all comands should be run from terminal inside the folder contanning our project

Conversion of SCSS to CSS
  When npm run dev or npm run build is called it goes into package.json and sees taht it should use Vite for bundling. Vite automatically looks for vite.config.js in which it's specified  that during the
  preprocessing  a source map of the original SCSS code should be created and made available in DevTools. It also specifies that in the final build part of the process the source map should be  embedded inline.
  
  When Vite runs into a .scss file it knows that it needs to convert it to CSS adn call Sass to do that. Sass converts things like variables, nesting, and mixins into plain CSS that the browser
  can understand. Vite then just bundles and compresses the CSS files into one sinugalr to save the memory, kind of like zipping the file.

Where to find the generated CSS and corresponding source maps
  After running npm run build the generated CSS file can be found inside dist/assets/ as index-hash.css. This file is the bundled, minified version of the original SCSS and does not correspond 1-to-1 to what
  was authored. The source map is embedded at the end of that same CSS file as an inline comment starting with: /*# sourceMappingURL.
  This is also visible in the browser DevTools under Sources, where you can see the original style.scss file instead of the compiled CSS, thanks to the source map.
  
