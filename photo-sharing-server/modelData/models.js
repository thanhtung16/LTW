// Dữ liệu mẫu để nạp vào MongoDB bằng dbLoad.js.
const schemaInfo = {
  load_date_time: "Fri Apr 29 2016 01:45:15 GMT-0700 (PDT)",
  __v: 0,
  _id: "57231f1b30e4351f4e9f4bf6",
};

// Người dùng mẫu

const im = {
  _id: "57231f1a30e4351f4e9f4bd7",
  first_name: "Ian",
  last_name: "Malcolm",
  location: "Austin, TX",
  description: "Lẽ ra mình nên ở yên trong xe.",
  occupation: "Nhà toán học",
};
const er = {
  _id: "57231f1a30e4351f4e9f4bd8",
  first_name: "Ellen",
  last_name: "Ripley",
  location: "Nostromo",
  description: "Mình là phi công bậc 6.",
  occupation: "Chuẩn úy",
};
const pt = {
  _id: "57231f1a30e4351f4e9f4bd9",
  first_name: "Peregrin",
  last_name: "Took",
  location: "Gondor",
  description: "Quê nhà ở phía sau, cả thế giới ở phía trước. Còn bao con đường phải đi qua, từ bóng tối đến tận cùng màn đêm, cho tới khi muôn vì sao bừng sáng. Rồi sương mù, mây và bóng tối cũng sẽ tan dần…",
  occupation: "Thủ lĩnh",
};
const rk = {
  _id: "57231f1a30e4351f4e9f4bda",
  first_name: "Rey",
  last_name: "Kenobi",
  location: "D'Qar",
  description: "Rất vui được có mặt ở đây!",
  occupation: "Thành viên quân kháng chiến",
};
const al = {
  _id: "57231f1a30e4351f4e9f4bdb",
  first_name: "April",
  last_name: "Ludgate",
  location: "Pawnee, IN",
  description: "Mình là phù thủy.",
  occupation: "Nhân viên quản lý động vật",
};
const jo = {
  _id: "57231f1a30e4351f4e9f4bdc",
  first_name: "John",
  last_name: "Ousterhout",
  location: "Stanford, CA",
  description: "Mình dạy môn CS142.",
  occupation: "Giáo sư",
};

const users = [im, er, pt, rk, al, jo];

// Ảnh mẫu
const photo1 = {
  _id: "57231f1a30e4351f4e9f4bdd",
  date_time: "2012-08-30 10:44:23",
  file_name: "ouster.jpg",
  user_id: jo._id,
};
const photo2 = {
  _id: "57231f1a30e4351f4e9f4bde",
  date_time: "2009-09-13 20:00:00",
  file_name: "malcolm2.jpg",
  user_id: im._id,
};
const photo3 = {
  _id: "57231f1a30e4351f4e9f4bdf",
  date_time: "2009-09-13 20:05:03",
  file_name: "malcolm1.jpg",
  user_id: im._id,
};
const photo4 = {
  _id: "57231f1a30e4351f4e9f4be0",
  date_time: "2013-11-18 18:02:00",
  file_name: "ripley1.jpg",
  user_id: er._id,
};
const photo5 = {
  _id: "57231f1a30e4351f4e9f4be1",
  date_time: "2013-09-20 17:30:00",
  file_name: "ripley2.jpg",
  user_id: er._id,
};
const photo6 = {
  _id: "57231f1a30e4351f4e9f4be2",
  date_time: "2009-07-10 16:02:49",
  file_name: "kenobi1.jpg",
  user_id: rk._id,
};
const photo7 = {
  _id: "57231f1a30e4351f4e9f4be3",
  date_time: "2010-03-18 23:48:00",
  file_name: "kenobi2.jpg",
  user_id: rk._id,
};
const photo8 = {
  _id: "57231f1a30e4351f4e9f4be4",
  date_time: "2010-08-30 14:26:00",
  file_name: "kenobi3.jpg",
  user_id: rk._id,
};
const photo9 = {
  _id: "57231f1a30e4351f4e9f4be5",
  date_time: "2013-12-03 09:02:00",
  file_name: "took1.jpg",
  user_id: pt._id,
};
const photo10 = {
  _id: "57231f1a30e4351f4e9f4be6",
  date_time: "2013-12-03 09:03:00",
  file_name: "took2.jpg",
  user_id: pt._id,
};
const photo11 = {
  _id: "57231f1a30e4351f4e9f4be7",
  date_time: "2013-09-04 09:16:32",
  file_name: "ludgate1.jpg",
  user_id: al._id,
};
const photo12 = {
  _id: "57231f1a30e4351f4e9f4be8",
  date_time: "2008-10-16 17:12:28",
  file_name: "kenobi4.jpg",
  user_id: rk._id,
};

const photos = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6,
  photo7,
  photo8,
  photo9,
  photo10,
  photo11,
  photo12,
];

// Bình luận mẫu
const comment1 = {
  _id: "57231f1a30e4351f4e9f4be9",
  date_time: "2012-09-02 14:01:00",
  comment: "Học ngôn ngữ lập trình mới khó thật, mình cứ quên thẻ đóng </div> suốt!",
  user: jo,
  photo_id: photo1._id,
};

const comment2 = {
  _id: "57231f1a30e4351f4e9f4bea",
  date_time: "2013-09-06 14:02:00",
  comment: "Mình thử viết một bình luận dài hơn một chút. Nếu viết dài đến hết dòng thì phần chữ còn lại có tự xuống dòng không nhỉ?",
  user: jo,
  photo_id: photo1._id,
};

const comment3 = {
  _id: "57231f1a30e4351f4e9f4beb",
  date_time: "2013-09-08 14:06:00",
  comment: "Nếu bạn thấy chữ <b>in đậm</b> hiện lên đậm hơn các chữ khác thì trang đang xử lý thẻ HTML chưa đúng.",
  user: jo,
  photo_id: photo1._id,
};

const comment4 = {
  _id: "57231f1a30e4351f4e9f4bec",
  date_time: "2009-09-14 18:07:00",
  comment: "Quá trình tiến hóa cho ta thấy rằng không gì có thể kìm hãm sự sống. Dù phải vượt qua bao trở ngại và nguy hiểm, sự sống vẫn luôn tìm được lối đi.",
  user: im,
  photo_id: photo2._id,
};

const comment5 = {
  _id: "57231f1a30e4351f4e9f4bed",
  date_time: "2013-11-28 17:45:13",
  comment: "Mình vừa đi xa về. Sao tự nhiên thấy mọi người ngơ ngác thế nhỉ?",
  user: er,
  photo_id: photo5._id,
};

const comment6 = {
  _id: "57231f1a30e4351f4e9f4bee",
  date_time: "2013-11-02 14:07:00",
  comment: "Rey ơi, khéo tay quá! Bạn tận dụng đồ cũ hay thật đấy. Chỉ mình vài mẹo được không?",
  user: er,
  photo_id: photo7._id,
};

const comment7 = {
  _id: "57231f1a30e4351f4e9f4bef",
  date_time: "2013-11-02 14:09:15",
  comment: "Được chứ! Mình cũng thích những gì bạn làm lắm. Mình đang đi xa, khi nào về thì gặp nhau nhé!",
  user: rk,
  photo_id: photo7._id,
};

const comment8 = {
  _id: "57231f1a30e4351f4e9f4bf0",
  date_time: "2010-09-06 13:59:33",
  comment: "Hôm nay mình có bạn mới! Đúng hơn là bạn ấy tự đi theo mình về nhà.",
  user: rk,
  photo_id: photo8._id,
};

const comment9 = {
  _id: "57231f1a30e4351f4e9f4bf1",
  date_time: "2008-10-16 18:04:55",
  comment: "Thiếu chiếc xe này thì mình chẳng đi đâu được! Mình tự ráp nó từ đồ cũ mà nó chạy nhanh chẳng kém xe của phe Đế chế Thứ nhất.",
  user: rk,
  photo_id: photo12._id,
};

const comment10 = {
  _id: "57231f1a30e4351f4e9f4bf2",
  date_time: "2013-12-04 13:12:00",
  comment: "Ý bạn là bạn chưa bao giờ nghe đến bữa sáng thứ hai à?",
  user: pt,
  photo_id: photo10._id,
};

const comment11 = {
  _id: "57231f1a30e4351f4e9f4bf3",
  date_time: "2013-09-04 10:14:32",
  comment: "Đẹp nhưng lạnh lùng, thích ở một mình. Chẳng chịu nghe lời ai, thỉnh thoảng mới chịu hợp tác.",
  user: al,
  photo_id: photo11._id,
};

const comment12 = {
  _id: "57231f1a30e4351f4e9f4bf4",
  date_time: "2016-01-04 2:00:01",
  comment: "Trong ảnh bạn là người nào thế?",
  user: al,
  photo_id: photo9._id,
};

const comment13 = {
  _id: "57231f1a30e4351f4e9f4bf5",
  date_time: "2016-01-04 2:04:01",
  comment: "Mình là người cao ấy.",
  user: pt,
  photo_id: photo9._id,
};

const comments = [
  comment1,
  comment2,
  comment3,
  comment4,
  comment5,
  comment6,
  comment7,
  comment8,
  comment9,
  comment10,
  comment11,
  comment12,
  comment13,
];

// Mỗi ảnh có một danh sách bình luận riêng.
for (const photo of photos) {
  photo.comments = [];
  for (const comment of comments) {
    if (comment.photo_id === photo._id) {
      photo.comments.push(comment);
    }
  }
}

function userListModel() {
  return users;
}

function userModel(userId) {
  for (const user of users) {
    if (user._id === userId) {
      return user;
    }
  }
  return null;
}

function photoOfUserModel(userId) {
  const result = [];
  for (const photo of photos) {
    if (photo.user_id === userId) {
      result.push(photo);
    }
  }
  return result;
}

function schemaModel() {
  return schemaInfo;
}

module.exports = {
  userListModel: userListModel,
  userModel: userModel,
  photoOfUserModel: photoOfUserModel,
  schemaInfo: schemaModel,
};
