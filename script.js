const reels = [
  {
    ismuted: true,
    username: "frankflores",
    likeCount: 14820,
    isLiked: false,
    commentCount: 423,
    shareCount: 92,
    repostCount: 15,
    isFollowed: false,
    caption: "Start Your Car and make some noise 😉❤️ #drift #c300 #mercedes #car #smoke #blacksmoke",
    video: "./reels/video1.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    ismuted: true,
    username: "foodkitchen",
    likeCount: 9820,
    isLiked: true,
    commentCount: 184,
    shareCount: 41,
    repostCount: 8,
    isFollowed: false,
    caption: "Chicken and rice with coriander raita 🥣 Comment “chicken” for the full recipe Is she in love with someone? Maybe. But more than anything, she’s in love with her life. With slow meals and warm kitchens. With the way garlic sizzles. With how food holds memories. With how it feels to choose herself, every single day. This is what being in love looks like.",
    video: "./reels/video2.mp4",
    userprofile: "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=1023&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    ismuted: true,
    username: "tripescape",
    likeCount: 22150,
    isLiked: false,
    commentCount: 612,
    shareCount: 138,
    repostCount: 22,
    isFollowed: true,
    caption: "Just a rider on a bike trip 😎",
    video: "./reels/video3.mp4",
    userprofile: "https://images.unsplash.com/photo-1570158268183-d296b2892211?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    ismuted: true,
    username: "techcraft",
    likeCount: 54200,
    isLiked: false,
    commentCount: 822,
    shareCount: 201,
    repostCount: 30,
    isFollowed: false,
    caption: "Built with logic, powered by code 😎",
    video: "./reels/video4.mp4",

    userprofile: "https://plus.unsplash.com/premium_photo-1689606093808-3cb4393248d2?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    ismuted: true,
    username: "localtrainlove",
    likeCount: 3120,
    isLiked: true,
    commentCount: 102,
    shareCount: 55,
    repostCount: 38,
    isFollowed: true,
    caption: "Window seat + train vibes = peace 🚆✨",
    video: "./reels/video5.mp4",
    userprofile: "https://images.unsplash.com/photo-1599566150163-29194dcaad36"
  },
  {
    ismuted: true,
    username: "fitnessbymegha",
    likeCount: 27450,
    isLiked: false,
    commentCount: 540,
    shareCount: 87,
    repostCount: 61,
    isFollowed: true,
    caption: "Every Gymbro will relate #bodybuilding #fitness #shorts",
    video: "./reels/video6.mp4",

    userprofile: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6"
  },
  {
    ismuted: true,
    username: "streetfoodlover",
    likeCount: 68000,
    isLiked: true,
    commentCount: 1304,
    shareCount: 412,
    repostCount: 89,
    isFollowed: false,
    caption: "You won’t believe this burger exists 🤯🍔",
    video: "./reels/video7.mp4",

    userprofile: "https://images.unsplash.com/photo-1552058544-f2b08422138a"
  },
  {
    ismuted: true,
    username: "musicbytara",
    likeCount: 14500,
    isLiked: false,
    commentCount: 267,
    shareCount: 73,
    repostCount: 90,
    isFollowed: true,
    caption: "Late night vibes // piano version 🎹✨",
    video: "./reels/video8.mp4",

    userprofile: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
  },
  {
    ismuted: true,
    username: "techreviews101",
    likeCount: 23180,
    isLiked: true,
    commentCount: 481,
    shareCount: 120,
    repostCount: 103,
    isFollowed: false,
    caption: "The most underrated smartphone of 2024 📱",
    video: "./reels/video9.mp4",

    userprofile: "https://images.unsplash.com/photo-1511367461989-f85a21fda167"
  },
  {
    ismuted: true,
    username: "learnanimations",
    likeCount: 18740,
    isLiked: false,
    commentCount: 350,
    shareCount: 92,
    repostCount: 74,
    isFollowed: true,
    caption: "The new Lando Norris website just dropped — what a masterpiece. Huge shoutout to @offbrand.studio for the insane craftsmanship! We're honored to see our Effect 025 integrated into the project. Built with @gsap_greensock on @webflow 💚 Get access now. ↳ link in bio",
    video: "./reels/video10.mp4",

    userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  }
];
var allReels = document.querySelector('.all-reels')

function formatCount(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  }
  return String(num)
}


function addData() {
  var sum = ''
  reels.forEach(function (elem, idx) {
    sum = sum + `<div class="reel">
          <video autoplay loop ${elem.ismuted ? 'muted' : ''} src="${elem.video}"></video>
          <div class="mute" id=${idx}>
          ${elem.ismuted?'<i class="ri-volume-mute-fill"></i>':'<i class="ri-volume-up-line"></i>'}
      
    </div>
          <div class="bottom">
            <div class="user">
              <img
                src="${elem.userprofile}"
                alt="">
              <h4>${elem.username}</h4>
              <button id=${idx} class='follow'>${elem.isFollowed ? 'following' : 'Follow'}</button>
            </div>
            <h3>${elem.caption}</h3>
          </div>
          <div class="right">
            <div id=${idx} class="like">
              <h4 class="like-icon icon">${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
              <h6>${formatCount(elem.likeCount)}</h6>
            </div>
            <div class="comment">
              <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
              <h6>${formatCount(elem.commentCount)}</h6>
            </div>
            <div class="repost">
              <h4 class="repost-icon icon"><i class="ri-repeat-2-line"></i></h4>
              <h6>${formatCount(elem.repostCount)}</h6>
            </div>
            <div class="share">
              <h4 class="share-icon icon"><i class="ri-send-ins-line"></i></h4>
              <h6>${formatCount(elem.shareCount)}</h6>
            </div>
            <div class="save">
              <h4 class="save-icon icon"><i class="ri-bookmark-line"></i></h4>
            </div>
            <div class="menu">
              <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
            </div>
          </div>
        </div>`
  })

  allReels.innerHTML = sum
}

addData()


allReels.addEventListener('click', function (dets) {

  if (dets.target.className == 'like') {
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCount++
      reels[dets.target.id].isLiked = true
    } else {
      reels[dets.target.id].likeCount--
      reels[dets.target.id].isLiked = false
    }

    addData()
  }
  
  if (dets.target.className == 'follow') {
    if (!reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = true
    } else {
      reels[dets.target.id].isFollowed = false
    }

    addData()
  }

 if (dets.target.className == 'mute') {
    if (!reels[dets.target.id].ismuted) {
      reels[dets.target.id].ismuted = true
    } else {
      reels[dets.target.id].ismuted = false
    }
    addData()
  }

})
// Double heart like on double click

// Since reels are rendered dynamically, need to delegate event on .all-reels, and for each .reel img
// Also, create a heart overlay inside each reel dynamically for the animation

// Add the following right after rendering the reels

// Helper: Attach double click events to all .reel images and prepare a heart overlay
function setupDoubleHeartLike() {
  // Select all .reel elements
  document.querySelectorAll('.reel').forEach(function (reel, idx) {
    // Avoid duplicate hearts or listeners
    let existingHeart = reel.querySelector('.dbl-heart');
    if (existingHeart) existingHeart.remove();

    // Create the heart overlay 
    let heart = document.createElement('img');
    heart.src = "./asset/heart-icon-degrade-gradient-instagram-260nw-1461294554.png";
    heart.className = "dbl-heart";
    heart.style.position = "absolute";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.transform = "translate(-50%, -50%) scale(0) rotate(-60deg)";
    heart.style.opacity = 0;
    heart.style.width = "100px";
    heart.style.height = "100px";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 0.4s cubic-bezier(.18,.89,.32,1.28)";
    heart.style.zIndex = 10;
    reel.appendChild(heart);

    // Setup double click on the video or img
    let media = reel.querySelector("video, img");
    if (media) {
      // Remove any previous dblclick to prevent stacking
      media.ondblclick = null;

      media.ondblclick = function () {
        // Heart animation
        heart.style.opacity = 1;
        heart.style.transform = "translate(-50%, -50%) scale(1) rotate(0deg)";

        setTimeout(function () {
          heart.style.transform = "translate(-50%, -300%) scale(1) rotate(60deg)";
        }, 800);

        setTimeout(function () {
          heart.style.opacity = 0;
        }, 1000);

        setTimeout(function () {
          heart.style.transform = "translate(-50%, -300%) scale(0) rotate(-60deg)";
        }, 1200);

        // Heart 'like' logic, also like the reel if not already liked
        if (!reels[idx].isLiked) {
          reels[idx].likeCount++;
          reels[idx].isLiked = true;
          addData();
        }
      }
    }
  });
}

// Call setupDoubleHeartLike() whenever reels are (re)rendered
// Patch your addData function:

const _origAddData = addData;
addData = function () {
  _origAddData();
  setupDoubleHeartLike();
};

// Initial call on first render
setupDoubleHeartLike();

/* 
  You may want to enhance styling for .dbl-heart in your CSS for smoother effect:
  .dbl-heart {
    filter: drop-shadow(0 4px 24px #fff6);
    pointer-events: none;
    user-select: none;
  }
*/



