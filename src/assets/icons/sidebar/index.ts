import classHover from './admin/class-hover.svg';
import classManage from './admin/class.svg';
import contestHover from './admin/contest-hover.svg';
import contestManage from './admin/contest.svg';
import leaderboardHover from './admin/leaderboard-hover.svg';
import leaderboardManage from './admin/leaderboard.svg';
import logoutLight from './admin/logout.svg';
import noticeHover from './admin/notice-hover.svg';
import noticeManage from './admin/notice.svg';
import usersHover from './admin/users-hover.svg';
import usersMange from './admin/users.svg';
import challenges from './challenges.svg';
import classUser from './class-user.svg';
import classIcon from './class.svg';
import competition from './competition.svg';
import contests from './contest.svg';
import exam from './exam.svg';
import lectureBank from './lecture-bank.svg';
import lesson from './lesson.svg';
import logout from './logout.svg';
import rank from './rank.svg';
import reviews from './review.svg';
import testBank from './test-bank.svg';

export const sidebar = {
  CLASS: classIcon,
  CONTEST: competition,
  EXAM: exam,
  LESSON: lesson,
  LECTURE_BANK: lectureBank,
  TEST_BANK: testBank,
  CHALLENGES: challenges,
  CLASS_USER: classUser,
  RANK: rank,
  REVIEWS: reviews,
  CONTESTS: contests,
  LOGOUT: logout,
  admin: {
    CLASS: classManage,
    CLASS_HOVER: classHover,
    CONTEST: contestManage,
    CONTEST_HOVER: contestHover,
    LEADERBOARD: leaderboardManage,
    LEADERBOARD_HOVER: leaderboardHover,
    NOTICE: noticeManage,
    NOTICE_HOVER: noticeHover,
    USERS: usersMange,
    USERS_HOVER: usersHover,
    LOGOUT: logoutLight,
  },
};
