MY DIGITAL STORE - MOBILE SETUP

1) ZIP extract karein.
2) GitHub account banayein: https://github.com
3) New public repository banayein: my-digital-store
4) Is folder ki sabhi files repository mein upload karein (Add file > Upload files > Commit changes).
5) GitHub repository Settings > Pages > Build and deployment mein "Deploy from a branch" select karein, branch main aur folder /(root) select karke Save karein.
6) Kuch minute baad Pages URL milega: https://YOUR-USERNAME.github.io/my-digital-store/
7) URL Chrome mein kholein. Menu > Install app / Add to Home screen.

APNA APP ADD KARNA:
- APK ko GitHub Releases mein upload karein (repo > Releases > Draft a new release).
- Release asset ka direct URL copy karein.
- apps.js edit karein. APP_LIST mein object add karein, jaise:
  {name:"Mera App",category:"Education",version:"1.0",size:"18 MB",developer:"Aapka naam",icon:"📘",description:"App ka short description",url:"PASTE_RELEASE_ASSET_URL",status:"live"}
- File save karke GitHub par apps.js upload/replace karein aur commit karein.
- Apni APK sirf tab publish karein jab aap uske owner hon ya distribution ki permission ho.

IMPORTANT:
- Ye starter PWA website hai, Google Play Store nahi.
- Static GitHub Pages mein secure private admin login/upload dashboard nahi hota. Is version mein sirf aap repository owner ke roop mein apps.js aur APK release update karte hain.
- GitHub Pages ko commercial SaaS ya e-commerce service ke roop mein use karne par restrictions hain; policies check karein.
- APKs ko publish karne se pehle malware scan, permission review, developer identity, version/signature verification aur takedown/contact process rakhein.
- Browser PWA install ka option browser/device par depend karta hai. HTTPS zaroori hai.
- Play Store par listing karne ke liye Google Play Console alag hai aur free nahi.
