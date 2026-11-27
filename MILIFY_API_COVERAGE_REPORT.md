# گزارش پوشش API میلی‌فای

نسخهٔ بررسی‌شده شامل تغییرات محلی ثبت‌نشده است. آزمون manage.py check پیش از بارگذاری پروژه به دلیل نبود بستهٔ Django متوقف شد. تعداد اتصال‌های تأییدشده با درخواست واقعی در این ممیزی صفر است. پاسخ، مجوز و اثر نوشتن در پایگاه داده آزمایش نشد.

## شمارش

44 فایل page.tsx، با گسترش یک مسیر پویا به ۴۷ فریم، 90 الگوی صفحه پیش از احتساب alias. جدول Rewrite شامل 33 ورودی است. از ۴۷ فریم، ۴ فریم فراخوانی واقعی در سورس دارند و ۴۳ فریم محتوای اصلی را از لایه‌های ثابت می‌خوانند. تعداد دکمه‌های Mock با تعداد فریم‌ها متفاوت است.

134 الگوی URL و 156 جفت روش/مسیر در بخش صریح Django و دو Router داخلی استخراج شد. 78 جفت با مسیر RTK و فراخوانی Hook تطابق لفظی دارند. بقیه شامل مصرف مستقیم، Slice بدون مصرف، الگوهای غیرقابل حل و APIهای بلااستفاده‌اند. Router ارثی Djoser، JWT ثانویه، مستندات و Django Admin در این شمارش نیستند. عدد قطعی بلااستفاده یا اتصال ناقص در سطح کل محصول از این شمارش به دست نمی‌آید.

## ماتریس محصول

مسیرهای نسبی نسبت به /api/ هستند. «ناقص» شامل حالتی است که مسیر عمومی با Rewrite صفحهٔ واقعی را می‌پوشاند.

| قابلیت | Frontend | Backend API | Endpoint | وضعیت | کمبود |
|---|---|---|---|---|---|
| ورود و ثبت‌نام | LoginForm و RegisterForm در فریم | JWT / Djoser | POST jwt/create/, users/ | ناقص | نشست معتبر و ثبت نهایی آزموده نشده |
| کاربر و پروفایل | profile و edit-profile تحت Rewrite | MyProfileView | GET/PATCH permissions/profile/ | Mock | فرم فریم به PATCH وصل نیست |
| OTP و دستگاه‌ها | otp، devices و security-logs | API متناظر یافت نشد | — | Frontend بدون Backend | چالش OTP، نشست و رویداد امنیتی |
| هنرمند و دنبال‌کردن | ArtistDetail و followApiSlice | Artist و FollowArtist | GET artists/<name>/ · POST artists/<uuid>/follow/ | ناقص | Rewrite پروفایل نام و دادهٔ نمونه نشان می‌دهد |
| موسیقی و پخش | پلیر واقعی و صف؛ فریم now-playing ثابت | پخش و ثبت شنیدن | GET player/<uuid>/ · POST player/<uuid>/listen/ | ناقص | اتصال فریم به ترک جاری |
| آلبوم و دیسکوگرافی | صفحات پویا و فریم album | AlbumTracksView | GET album/<artist>/<title>/ | ناقص | فریم شناسهٔ آلبوم را مصرف نمی‌کند |
| پلی‌لیست و کتابخانه | صفحه قدیمی و RTK | PlaylistViewSet | GET/POST playlists/ · POST playlists/<id>/add-track/ | ناقص | ساخت و ویرایش داخل فریم |
| آهنگ پسندیده | LikedSongs و AddLikeSongs مستقل | LikedSong | GET liked-songs/ · POST songs/<uuid>/like/ | ناقص | API آرایهٔ رکورد حاوی song می‌دهد؛ Slice آن را Song[] تعریف کرده |
| Explore و Search | ExploreCatalog دسکتاپ و موبایل | GlobalSearchView و BrowseGenresView | GET search/ · GET genres/browse/ | ناقص | فقط اولین صفحه؛ آلبوم جدید و پیشنهاد شخصی نمایش داده نمی‌شود |
| تاریخچه و پیشنهاد | هوک در صفحات قدیمی؛ فریم history ثابت | RecentlyPlayed و ForYou | GET recently-played/ · GET recommendations/for-you/ | ناقص | داده در فریم اصلی مصرف نمی‌شود |
| اشتراک و پرداخت | browse/trackpacks خرید واقعی؛ فریم‌ها ثابت | Plan، Subscription، Payment | GET subscriptions/plans/ · POST subscriptions/purchase/ | ناقص | پرداخت اشتراک معادل checkout کالای فیزیکی نیست |
| کیف پول و درآمد | آمار ادمین و invoices نمونه | Wallet و WalletTransaction | GET subscriptions/access/revenue/ | ناقص | تاریخچه تراکنش خصوصی کاربر در فریم |
| اعلان‌ها | صفحهٔ قدیمی قابلیت خواندن/حذف دارد | UserNotification | GET permissions/notifications/ · PATCH .../read-all/ | ناقص | Rewrite اعلان‌ها عملیات را می‌پوشاند |
| تبلیغات | AudioAd و سرویس مدیریت | Advertisement، impression و click | POST ads/advertisements/<id>/impression/ | ناقص | پنل و مصرف پخش را جداگانه باید آزمود |
| Beat و تهیه‌کننده | beats، producers و purchases مستقل | Beat، BeatLicense و BeatPurchase | GET beats/ · POST beats/<id>/buy/ · GET my/purchases/ | ناقص | خرید، حق دسترسی و دانلود با حساب آزمایشی تأیید نشده |
| آمار و پنل مدیریت | کامپوننت و Slice مدیریت | آمار هنرمند و درآمد | GET dashboard/<name>/ · GET subscriptions/access/revenue/chart/ | ناقص | وجود ماژول ادمین به معنی Route قابل دسترس نیست |
| محصول و سفارش هنرمند | store/product/orders/cart | مدل کالای فیزیکی یافت نشد | — | Mock | محصول، موجودی، سفارش و ارسال |
| کنسرت | live | مدل کنسرت یافت نشد | — | Mock | چرخه رویداد، دسترسی، ingest و توزیع ویدئو |
| پخش دونفره | کنترل نشست عملیاتی پیدا نشد | مدل نشست مشترک یافت نشد | — | فاقد پیاده‌سازی دوطرفه | دعوت، انقضا، مجوز دو عضو و WebSocket |
| کیفیت صوت | stream-quality | Songs.track تک‌فایلی | — | Mock | نسخه صوتی، bitrate و تعویض منبع |

## فهرست روش‌ها و مصرف‌کنندگان

ستون آخر محل فراخوانی Hook است. «بدون تطابق» نیاز به بررسی جدول fetch و فراخوانی‌های پویا دارد. نام Hook مشترک بین Sliceها قابل ابهام است. سطح مجوز از View استخراج شده و شامل همهٔ کنترل‌های مالکیت داخل بدنه نیست.

| روش | Endpoint | View | Permission | فراخوانی RTK |
|---|---|---|---|---|
| GET | /api/permissions/notifications/ | accounts/notifications/views.py:22 | [IsAuthenticated] | frontend/app/notifications/page.tsx:75, frontend/app/profile/page.tsx:28, frontend/shared/MenuBar/MenuBar.tsx:70 |
| PATCH | /api/permissions/notifications/<int:id>/read/ | accounts/notifications/views.py:32 | [IsAuthenticated] | frontend/app/notifications/page.tsx:78 |
| PATCH | /api/permissions/notifications/read-all/ | accounts/notifications/views.py:53 | [IsAuthenticated] | frontend/app/notifications/page.tsx:81 |
| DELETE | /api/permissions/notifications/<int:id>/ | accounts/notifications/views.py:70 | [IsAuthenticated] | frontend/app/notifications/page.tsx:84 |
| POST | /api/permissions/push-subscriptions/ | accounts/notifications/views.py:87 | [IsAuthenticated] | فقط تعریف RTK |
| DELETE | /api/permissions/push-subscriptions/<int:id>/ | accounts/notifications/views.py:92 | [IsAuthenticated] | فقط تعریف RTK |
| POST | /api/permissions/admin/login/ | accounts/admin_views.py:32 | [] | frontend/hooks/authhooks/use-login-admin.ts:35 |
| GET | /api/permissions/admin/users/ | accounts/admin_views.py:90 | [IsAdminUser] | frontend/features/admin/hooks/useDashboard.ts:13 |
| POST | /api/permissions/admin/users/create/ | accounts/admin_views.py:225 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/permissions/admin/users/<int:id>/ | accounts/admin_views.py:179 | [IsAdminUser] | فقط تعریف RTK |
| PUT | /api/permissions/admin/users/<int:id>/update/ | accounts/admin_views.py:148 | [IsAdminUser] | فقط تعریف RTK |
| PATCH | /api/permissions/admin/users/<int:id>/toggle-active/ | accounts/admin_views.py:193 | [IsAdminUser] | frontend/features/admin/hooks/useDashboard.ts:22 |
| PATCH | /api/permissions/admin/users/<int:id>/password/ | accounts/admin_views.py:250 | [IsAdminUser] | بدون تطابق |
| DELETE | /api/permissions/admin/users/<int:id>/delete/ | accounts/admin_views.py:292 | [IsAdminUser] | بدون تطابق |
| POST | /api/permissions/support/ | accounts/views.py:20 | [AllowAny] | frontend/app/home/page.tsx:41 |
| GET | /api/permissions/profile/ | accounts/views.py:106 | [IsAuthenticated] | frontend/app/profile/page.tsx:25, frontend/app/settings/edit-profile/page.tsx:27, frontend/shared/NavSlider/AccountButton.tsx:12 |
| PATCH | /api/permissions/profile/ | accounts/views.py:106 | [IsAuthenticated] | frontend/app/settings/edit-profile/page.tsx:34 |
| PUT | /api/permissions/profile/ | accounts/views.py:106 | [IsAuthenticated] | بدون تطابق |
| POST | /api/permissions/change-password/ | accounts/views.py:81 | [IsAuthenticated] | frontend/app/settings/change-password/page.tsx:34 |
| GET | /api/admin/artists/ | artists/admin_views.py:21 | [IsAdminUser] | frontend/components/Admin/DashboardOverviewCards.tsx:64 |
| GET | /api/admin/artists/<int:id>/ | artists/admin_views.py:116 | [IsAdminUser] | فقط تعریف RTK |
| PATCH | /api/admin/artists/<int:id>/toggle-featured/ | artists/admin_views.py:79 | [IsAdminUser] | فقط تعریف RTK |
| PATCH | /api/admin/artists/<int:id>/toggle-active/ | artists/admin_views.py:140 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/admin/follows/ | artists/admin_views.py:183 | [IsAdminUser] | بدون تطابق |
| POST | /api/admin/artists/create/ | artists/admin_views.py:223 | [IsAdminUser] | فقط تعریف RTK |
| PATCH | /api/admin/artists/<int:id>/update/ | artists/admin_views.py:238 | [IsAdminUser] | فقط تعریف RTK |
| PUT | /api/admin/artists/<int:id>/update/ | artists/admin_views.py:238 | [IsAdminUser] | بدون تطابق |
| GET | /api/artists/<str:artistname>/songs/ | artists/views.py:129 | ارثی / داخل View | فقط تعریف RTK |
| POST | /api/artists2/ | artists/views.py:117 | [AllowAny] | بدون تطابق |
| PATCH | /api/artists/<int:pk>/ | artists/views.py:125 | ارثی / داخل View | بدون تطابق |
| PUT | /api/artists/<int:pk>/ | artists/views.py:125 | ارثی / داخل View | بدون تطابق |
| GET | /api/dashboard/<str:artistname>/ | artists/views.py:97 | ارثی / داخل View | بدون تطابق |
| GET | /api/dashboard/<str:artistname>/followers-chart/ | artists/views.py:65 | ارثی / داخل View | بدون تطابق |
| GET | /api/artists2/<str:artistname>/ | artists/views.py:112 | [AllowAny] | بدون تطابق |
| PATCH | /api/artists2/<str:artistname>/ | artists/views.py:112 | [AllowAny] | بدون تطابق |
| PUT | /api/artists2/<str:artistname>/ | artists/views.py:112 | [AllowAny] | بدون تطابق |
| GET | /api/artists/<str:artistname>/albums/ | artists/views.py:139 | ارثی / داخل View | frontend/components/Artist/ArtistButtons/ArtistPopularRelease.tsx:25 |
| POST | /api/artists/<uuid:artist_uuid>/follow/ | artists/views.py:155 | ارثی / داخل View | frontend/components/Artist/ArtistButtons/FollowButton.tsx:60 |
| GET | /api/artists/following/ | artists/views.py:210 | ارثی / داخل View | فقط تعریف RTK |
| GET | /api/artists/<uuid:artist_uuid>/followers/ | artists/views.py:180 | ارثی / داخل View | فقط تعریف RTK |
| GET | /api/artists/<uuid:artist_uuid>/is-following/ | artists/views.py:195 | ارثی / داخل View | frontend/components/Artist/ArtistButtons/FollowButton.tsx:46 |
| GET | /api/artists/ | artists/views.py:296 | ارثی / داخل View | frontend/components/FilterSlider/FilterSlider.tsx:36, frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:29 |
| GET | /api/artistslist/ | artists/views.py:296 | ارثی / داخل View | frontend/app/auth/register/page.tsx:61, frontend/app/google/callback/page.tsx:57, frontend/components/Library/AddArtistModal.tsx:20 |
| DELETE | /api/me/favorite-artists/ | artists/views.py:220 | [IsAuthenticated] | frontend/components/Library/AddArtistModal.tsx:24 |
| GET | /api/me/favorite-artists/ | artists/views.py:220 | [IsAuthenticated] | frontend/app/library/page.tsx:41, frontend/components/ArtistMiniCard/ArtistMiniCard.tsx:25, frontend/components/FilterSlider/FilterSlider.tsx:27, frontend/components/Library/AddArtistModal.tsx:21 |
| POST | /api/me/favorite-artists/ | artists/views.py:220 | [IsAuthenticated] | frontend/components/Library/AddArtistModal.tsx:23 |
| GET | /api/artists/<str:artistname>/ | artists/views.py:471 | [AllowAny] | frontend/app/artist/[artistname]/ArtistDetail.tsx:35, frontend/components/Artist/ArtistButtons/IconShortClip.tsx:21 |
| بررسی ارث‌بری | /api/stream/<path:file_path>/ | artists/views.py:482 | ارثی / داخل View | بدون تطابق |
| POST | /api/google/login/ | users/views.py:38 | [] | frontend/app/google/callback/page.tsx:48, frontend/shared/OAuthButton/OAuthButton.tsx:129 |
| POST | /api/google/complete-profile/ | users/views.py:263 | [IsAuthenticated] | frontend/app/google/callback/page.tsx:51 |
| POST | /api/jwt/create/ | users/views.py:285 | ارثی / داخل View | frontend/app/auth/register/page.tsx:54, frontend/hooks/authhooks/use-login.ts:37 |
| POST | /api/jwt/refresh/ | users/views.py:294 | ارثی / داخل View | بدون تطابق |
| POST | /api/jwt/verify/ | users/views.py:312 | ارثی / داخل View | frontend/hooks/authhooks/use-verify.ts:20 |
| POST | /api/logout/ | users/views.py:321 | ارثی / داخل View | frontend/app/settings/page.tsx:50, frontend/shared/MenuBar/MenuBar.tsx:75 |
| POST | /api/short-videos/<uuid:uuid>/like/ | music/views.py:86 | [IsAuthenticated] | frontend/features/explore/hooks/useVideoLikes.ts:17 |
| GET | /api/short-videos/<uuid:uuid>/comments/ | music/views.py:121 | [IsAuthenticated] | frontend/features/explore/hooks/useVideoComments.ts:48 |
| POST | /api/short-videos/<uuid:uuid>/comments/ | music/views.py:121 | [IsAuthenticated] | frontend/features/explore/hooks/useVideoComments.ts:58 |
| DELETE | /api/short-video-comments/<int:comment_id>/ | music/views.py:221 | [IsAuthenticated] | frontend/features/explore/hooks/useVideoComments.ts:61 |
| POST | /api/short-video-comments/<int:comment_id>/like/ | music/views.py:256 | [IsAuthenticated] | frontend/features/explore/hooks/useVideoComments.ts:64 |
| POST | /api/short-videos/<uuid:uuid>/share/ | music/views.py:289 | [IsAuthenticated] | frontend/features/explore/hooks/useReelsShare.ts:25, frontend/features/explore/ui/reels-viewer.tsx:46 |
| GET | /api/access/songs/ | music/admin_views.py:105 | [IsAdminUser] | frontend/components/Admin/DashboardOverviewCards.tsx:76 |
| GET | /api/access/songs/<int:id>/ | music/admin_views.py:222 | [IsAdminUser] | فقط تعریف RTK |
| POST | /api/access/songs/create/ | music/admin_views.py:255 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/access/playlists/ | music/admin_views.py:41 | [IsAdminUser] | فقط تعریف RTK |
| DELETE | /api/access/playlists/<uuid:unique_id>/ | music/admin_views.py:81 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/access/playlists/<uuid:unique_id>/ | music/admin_views.py:81 | [IsAdminUser] | فقط تعریف RTK |
| PATCH | /api/access/songs/<int:id>/update/ | music/admin_views.py:273 | [IsAdminUser] | فقط تعریف RTK |
| PUT | /api/access/songs/<int:id>/update/ | music/admin_views.py:273 | [IsAdminUser] | بدون تطابق |
| PATCH | /api/access/songs/<int:id>/toggle-published/ | music/admin_views.py:296 | [IsAdminUser] | فقط تعریف RTK |
| PATCH | /api/access/songs/<int:id>/toggle-verified/ | music/admin_views.py:338 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/tracks/<str:unique_id>/ | music/views.py:860 | ارثی / داخل View | frontend/app/track/[unique_id]/TrackDetail.tsx:68 |
| GET | /api/search/ | music/views.py:452 | ارثی / داخل View | frontend/components/Search/SearchHeaders/SearchInputSection.tsx:25, frontend/features/explore/ExploreCatalog.tsx:16 |
| GET | /api/genres/browse/ | music/views.py:379 | ارثی / داخل View | frontend/components/Search/SearchFilter/SearchFilterAllCard.tsx:81, frontend/features/explore/ExploreCatalog.tsx:15 |
| GET | /api/genres/browse/<str:name>/ | music/views.py:379 | ارثی / داخل View | frontend/app/search/genre/[genrename]/page.tsx:30 |
| GET | /api/big-card-artists/ | music/views.py:793 | ارثی / داخل View | frontend/components/FilterSlider/FilterSlider.tsx:52 |
| GET | /api/album/<str:artist_name>/<str:album_title>/ | music/views.py:761 | ارثی / داخل View | frontend/app/album/[artistname]/[album_name]/page.tsx:22 |
| POST | /api/songs/<uuid:song_id>/like/ | music/views.py:725 | [IsAuthenticated] | frontend/app/track/[unique_id]/TrackDetail.tsx:88, frontend/shared/ui/BottomSheet/MusicOptionsSheet.tsx:44 |
| GET | /api/liked-songs/ | music/views.py:746 | [IsAuthenticated] | frontend/app/library/LikedSongs/AddLikeSongs/page.tsx:24, frontend/app/library/LikedSongs/page.tsx:17 |
| GET | /api/songs/liked/status/ | music/views.py:696 | [IsAuthenticated] | frontend/app/track/[unique_id]/TrackDetail.tsx:93, frontend/shared/ui/BottomSheet/MusicOptionsSheet.tsx:47 |
| GET | /api/player/<uuid:unique_id>/ | music/views.py:906 | ارثی / داخل View | frontend/entities/artist/hooks/usePlaySong.ts:11 |
| POST | /api/player/<uuid:unique_id>/listen/ | music/views.py:932 | ارثی / داخل View | frontend/entities/artist/hooks/useListenTracker.ts:23 |
| GET | /api/fresh-tracks/ | music/views.py:847 | ارثی / داخل View | frontend/app/freshtrack/page.tsx:8, frontend/components/FilterSlider/FilterSlider.tsx:40 |
| GET | /api/trending/ | music/views.py:896 | ارثی / داخل View | frontend/app/trending/page.tsx:9, frontend/components/FilterSlider/FilterSlider.tsx:44 |
| GET | /api/albums/popular/ | music/views.py:877 | ارثی / داخل View | frontend/components/FilterSlider/FilterSlider.tsx:48 |
| GET | /api/albums/popular/detail/ | music/views.py:1022 | ارثی / داخل View | frontend/app/popular-albums/[artist]/[albums]/page.tsx:14 |
| GET | /api/albums/ | music/views.py:370 | ارثی / داخل View | فقط تعریف RTK |
| GET | /api/shorts/explore/ | music/views.py:1050 | ارثی / داخل View | frontend/app/search/page.tsx:12, frontend/features/explore/hooks/useExploreVideos.ts:12, frontend/features/explore/hooks/useShortVideo.ts:19 |
| GET | /api/shorts/<uuid:uuid>/ | music/views.py:1167 | ارثی / داخل View | frontend/features/explore/ui/reels-viewer.tsx:79 |
| POST | /api/artist2/songs/create/ | music/views.py:311 | [IsAuthenticated, IsArtist] | بدون تطابق |
| POST | /api/artist/albums/create/ | music/views.py:1177 | [IsAuthenticated, IsArtist] | بدون تطابق |
| GET | /api/artist/albums/ | music/views.py:1220 | [IsAuthenticated, IsArtist] | بدون تطابق |
| GET | /api/artist/songs/ | music/views.py:1231 | [IsAuthenticated, IsArtist] | بدون تطابق |
| POST | /api/artist/songs/create/ | music/views.py:1190 | [IsAuthenticated, IsArtist] | بدون تطابق |
| POST | /api/artist/shorts/create/ | music/views.py:1206 | [IsAuthenticated, IsArtist] | بدون تطابق |
| GET | /api/artist/shorts/ | music/views.py:1242 | [IsAuthenticated, IsArtist] | بدون تطابق |
| GET | /api/my-albums/ | music/views.py:1254 | [IsAuthenticated, IsArtist] | بدون تطابق |
| GET | /api/categories/ | music/recommendation_views.py:67 | [AllowAny] | بدون تطابق |
| POST | /api/songs/<str:unique_id>/skip/ | music/views.py:328 | ارثی / داخل View | بدون تطابق |
| GET | /api/tt/recommendations/ | music/recommendation_views.py:24 | [IsAuthenticated] | بدون تطابق |
| GET | /api/tt/recommendations/categories/ | music/recommendation_views.py:67 | [AllowAny] | frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:39 |
| GET | /api/ads/access/ads/ | ads/admin_views.py:51 | [IsAdminUser] | frontend/components/Admin/DashboardOverviewCards.tsx:88 |
| POST | /api/ads/access/ads/ | ads/admin_views.py:51 | [IsAdminUser] | فقط تعریف RTK |
| DELETE | /api/ads/access/ads/<uuid:id>/ | ads/admin_views.py:219 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/ads/access/ads/<uuid:id>/ | ads/admin_views.py:219 | [IsAdminUser] | بدون تطابق |
| PATCH | /api/ads/access/ads/<uuid:id>/ | ads/admin_views.py:219 | [IsAdminUser] | فقط تعریف RTK |
| PUT | /api/ads/access/ads/<uuid:id>/ | ads/admin_views.py:219 | [IsAdminUser] | بدون تطابق |
| GET | /api/ads/access/ads/<uuid:id>/stats/ | ads/admin_views.py:265 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/ads/advertisers/ | ads/views.py:28 | ارثی / داخل View | بدون تطابق |
| POST | /api/ads/advertisers/ | ads/views.py:28 | ارثی / داخل View | بدون تطابق |
| GET | /api/ads/campaigns/ | ads/views.py:71 | ارثی / داخل View | فقط تعریف RTK |
| POST | /api/ads/campaigns/ | ads/views.py:71 | ارثی / داخل View | بدون تطابق |
| GET | /api/ads/advertisements/ | ads/views.py:124 | ارثی / داخل View | frontend/entities/artist/hooks/useAudioPlayer.ts:233 |
| GET | /api/ads/advertisements/<uuid:pk>/ | ads/views.py:136 | ارثی / داخل View | بدون تطابق |
| POST | /api/ads/advertisements/<uuid:ad_id>/impression/ | ads/views.py:152 | ارثی / داخل View | frontend/components/player/AudioAd.tsx:41 |
| POST | /api/ads/advertisements/<uuid:ad_id>/click/ | ads/views.py:194 | ارثی / داخل View | frontend/components/player/AudioAd.tsx:44 |
| GET | /api/beats/ | music_producer/views.py:470 | ارثی / داخل View | frontend/app/(marketplace)/beats/page.tsx:78, frontend/app/browse/albums/page.tsx:12 |
| GET | /api/beats/<int:id>/ | music_producer/views.py:527 | ارثی / داخل View | frontend/app/(marketplace)/beats/[id]/page.tsx:41 |
| POST | /api/beats/<int:beat_id>/buy/ | music_producer/views.py:663 | [IsAuthenticated] | frontend/app/(marketplace)/beats/[id]/page.tsx:51 |
| GET | /api/producers/ | music_producer/views.py:556 | ارثی / داخل View | frontend/app/(marketplace)/producers/page.tsx:26 |
| GET | /api/producers/<uuid:uuid>/ | music_producer/views.py:593 | ارثی / داخل View | frontend/app/(marketplace)/producers/[uuid]/page.tsx:52 |
| GET | /api/producers/<uuid:uuid>/beats/ | music_producer/views.py:612 | ارثی / داخل View | frontend/app/(marketplace)/producers/[uuid]/page.tsx:57 |
| GET | /api/my/purchases/ | music_producer/views.py:1112 | [IsAuthenticated] | frontend/app/(marketplace)/beats/[id]/page.tsx:48, frontend/app/(marketplace)/purchases/page.tsx:20 |
| GET | /api/purchases/<uuid:purchase_id>/download/ | music_producer/views.py:1144 | [IsAuthenticated] | frontend/app/(marketplace)/beats/[id]/page.tsx:56, frontend/app/(marketplace)/purchases/page.tsx:25 |
| GET | /api/purchases/<uuid:purchase_id>/stream/ | music_producer/views.py:67 | [IsAuthenticated] | بدون تطابق |
| GET | /api/subscriptions/access/payments/ | subscriptions/admin_views.py:29 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/subscriptions/access/subscriptions/ | subscriptions/admin_views.py:90 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/subscriptions/access/revenue/ | subscriptions/admin_views.py:134 | [IsAdminUser] | frontend/components/Admin/DashboardOverviewCards.tsx:54 |
| GET | /api/subscriptions/access/revenue/chart/ | subscriptions/admin_views.py:252 | [IsAdminUser] | فقط تعریف RTK |
| GET | /api/subscriptions/artists/<str:artistname>/subscription/ | subscriptions/views.py:55 | [IsAuthenticated] | frontend/app/artist/[artistname]/ArtistDetail.tsx:45 |
| POST | /api/subscriptions/artists/<str:artistname>/subscription/ | subscriptions/views.py:55 | [IsAuthenticated] | فقط تعریف RTK |
| POST | /api/subscriptions/artists/subscription/tracks/<uuid:song_id>/ | subscriptions/views.py:184 | [IsAuthenticated] | فقط تعریف RTK |
| POST | /api/subscriptions/artists/subscription/tracks/<uuid:song_id>/approval/ | subscriptions/views.py:344 | [IsAuthenticated] | فقط تعریف RTK |
| GET | /api/subscriptions/artists/subscription/tracks/<uuid:song_id>/status/ | subscriptions/views.py:460 | [AllowAny] | فقط تعریف RTK |
| POST | /api/subscriptions/artists/<str:artistname>/subscription/purchase/ | subscriptions/views.py:582 | [IsAuthenticated] | frontend/app/artist/[artistname]/ArtistDetail.tsx:88 |
| GET | /api/subscriptions/me/artist-subscriptions/ | subscriptions/views.py:886 | [IsAuthenticated] | بدون تطابق |
| GET | /api/subscriptions/songs/<uuid:song_id>/subscription/access/ | subscriptions/views.py:927 | [AllowAny] | frontend/app/artist/[artistname]/ArtistDetail.tsx:72, frontend/components/Artist/ArtistTabs/MusicRowCard.tsx:49, frontend/entities/artist/hooks/useAudioCore.ts:24, frontend/entities/artist/hooks/useAudioPlayer.ts:104, frontend/entities/artist/hooks/useAudioPlayer.ts:115 |
| GET | /api/subscriptions/plans/ | subscriptions/views.py:952 | [AllowAny] | frontend/app/browse/trackpacks/page.tsx:33 |
| GET | /api/subscriptions/me/ | subscriptions/views.py:970 | [IsAuthenticated] | frontend/app/browse/trackpacks/page.tsx:23 |
| POST | /api/subscriptions/purchase/ | subscriptions/views.py:1011 | [IsAuthenticated] | frontend/app/browse/trackpacks/page.tsx:44 |
| GET | /api/recently-played/ | recentlyplayed/views.py:16 | [permissions.IsAuthenticated] | frontend/app/library/LikedSongs/AddLikeSongs/page.tsx:36, frontend/components/MusicFilterSlider/RecentMusics.tsx:13 |
| GET | /api/recommendations/suggest/<uuid:song_uuid>/ | recommendations/views.py:44 | ارثی / داخل View | frontend/app/library/LikedSongs/AddLikeSongs/page.tsx:33 |
| GET | /api/recommendations/for-you/ | recommendations/views.py:176 | [IsAuthenticated] | frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:34 |
| GET | /api/recommendations/fresh/ | recommendations/views.py:409 | [IsAuthenticated] | بدون تطابق |
| GET | /api/seo/artist/<str:artistname>/ | seo/views.py:13 | [AllowAny] | فقط تعریف RTK |
| GET | /api/seo/song/<uuid:unique_id>/ | seo/views.py:43 | [AllowAny] | بدون تطابق |
| GET | /api/seo/sitemap/ | seo/views.py:74 | [AllowAny] | بدون تطابق |
| GET | /api/playlists/ | music/views.py | IsAuthenticated | frontend/app/library/page.tsx:44, frontend/components/Library/PlaylistSelectorSheet.tsx:24, frontend/components/MusicFilterSlider/RecentMusics.tsx:12 |
| POST | /api/playlists/ | music/views.py | IsAuthenticated | frontend/app/library/page.tsx:59 |
| DELETE | /api/playlists/<uuid>/ | music/views.py | IsAuthenticated | بدون تطابق |
| GET | /api/playlists/<uuid>/ | music/views.py | IsAuthenticated | frontend/app/library/playlist/[unique_id]/page.tsx:27 |
| PATCH | /api/playlists/<uuid>/ | music/views.py | IsAuthenticated | بدون تطابق |
| PUT | /api/playlists/<uuid>/ | music/views.py | IsAuthenticated | بدون تطابق |
| POST | /api/playlists/<uuid>/add-track/ | music/views.py | IsAuthenticated | frontend/components/Library/PlaylistSelectorSheet.tsx:27 |
| POST | /api/playlists/<uuid>/remove-track/ | music/views.py | IsAuthenticated | frontend/components/Artist/ArtistTabs/OptionCardMusic.tsx:33 |
| GET | /api/view/ | songsview/views.py | IsAuthenticated | فقط تعریف RTK |
| POST | /api/view/ | songsview/views.py | IsAuthenticated | بدون تطابق |
| DELETE | /api/view/<pk>/ | songsview/views.py | IsAuthenticated | بدون تطابق |

## درخواست‌های مستقیم و واسط‌های Next.js

| فایل | مقصد |
|---|---|
| frontend/app/api/auth/refresh/route.ts:28 | `${apiUrl.replace(/\/+$/, "")}/api/jwt/refresh/` |
| frontend/app/api/image-proxy/route.ts:27 | imageUrl.toString() |
| frontend/app/artist/[artistname]/page.tsx:71 | `${API_URL}/api/seo/artist/${encodedArtistName}/` |
| frontend/app/google/callback/page.tsx:131 | "/api/auth/set-token" |
| frontend/app/settings/page.tsx:61 | "/api/auth/logout" |
| frontend/app/sitemap.ts:31 | `${API_URL}/api/seo/sitemap/` |
| frontend/app/track/[unique_id]/page.tsx:80 | `${API_URL}/api/seo/song/${encodeURIComponent(         uniqueId       )}/` |
| frontend/hooks/authhooks/use-login.ts:18 | "/api/auth/set-token" |
| frontend/proxy.ts:72 | `${apiUrl}/api/jwt/refresh/` |
| frontend/redux/services/apiSlice.ts:57 | "/api/auth/refresh" |
| frontend/shared/MenuBar/MenuBar.tsx:85 | "/api/auth/logout" |
| frontend/shared/OAuthButton/OAuthButton.tsx:159 | "/api/auth/set-token" |

## تعاریف سرویس Frontend

| عملیات | روش | مسیر در Slice | تعریف | مصرف Hook |
|---|---|---|---|---|
| artists | GET | artists/ | frontend/entities/artist/api/get-artist-api-slice.ts:5 | frontend/components/FilterSlider/FilterSlider.tsx:36, frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:29 |
| getAdminAds | GET | ads/access/ads/?${queryParams.toString()} | frontend/redux/services/admin/adminAdsApi.ts:208 | frontend/components/Admin/DashboardOverviewCards.tsx:88 |
| getAdminAd | GET | ads/access/ads/${id}/stats/ | frontend/redux/services/admin/adminAdsApi.ts:214 | یافت نشد |
| createAdminAd | POST | ads/access/ads/ | frontend/redux/services/admin/adminAdsApi.ts:243 | یافت نشد |
| updateAdminAd | PATCH | ads/access/ads/${id}/ | frontend/redux/services/admin/adminAdsApi.ts:269 | یافت نشد |
| deleteAdminAd | DELETE | ads/access/ads/${id}/ | frontend/redux/services/admin/adminAdsApi.ts:310 | یافت نشد |
| getCampaigns | GET | ads/campaigns/ | frontend/redux/services/admin/adminAdsApi.ts:344 | یافت نشد |
| getAdminArtists | GET | /admin/artists/?${params.toString()} | frontend/redux/services/admin/adminArtistsApi.ts:68 | frontend/components/Admin/DashboardOverviewCards.tsx:64 |
| getAdminArtist | GET | /admin/artists/${id}/ | frontend/redux/services/admin/adminArtistsApi.ts:122 | یافت نشد |
| createArtist | POST | /admin/artists/create/ | frontend/redux/services/admin/adminArtistsApi.ts:152 | یافت نشد |
| updateArtist | PATCH | /admin/artists/${id}/update/ | frontend/redux/services/admin/adminArtistsApi.ts:211 | یافت نشد |
| toggleArtistFeatured | PATCH | /admin/artists/${id}/toggle-featured/ | frontend/redux/services/admin/adminArtistsApi.ts:290 | یافت نشد |
| toggleArtistActive | PATCH | /admin/artists/${id}/toggle-active/ | frontend/redux/services/admin/adminArtistsApi.ts:318 | یافت نشد |
| adminLogin | POST | /permissions/admin/login/ | frontend/redux/services/admin/adminAuthApi.ts:38 | frontend/hooks/authhooks/use-login-admin.ts:35 |
| getAdminMe | GET | /users/me/ | frontend/redux/services/admin/adminAuthApi.ts:49 | یافت نشد |
| getAdminPayments | GET | /subscriptions/access/payments/?${params.toString()} | frontend/redux/services/admin/adminPaymentsApi.ts:59 | یافت نشد |
| getAdminPlaylists | GET | /access/playlists/?${params.toString()} | frontend/redux/services/admin/adminPlaylistsApi.ts:44 | یافت نشد |
| getAdminPlaylist | GET | /access/playlists/${uniqueId}/ | frontend/redux/services/admin/adminPlaylistsApi.ts:72 | یافت نشد |
| deleteAdminPlaylist | DELETE | /access/playlists/${uniqueId}/ | frontend/redux/services/admin/adminPlaylistsApi.ts:92 | یافت نشد |
| getAdminRevenue | GET | subscriptions/access/revenue/ | frontend/redux/services/admin/adminRevenueApi.ts:46 | frontend/components/Admin/DashboardOverviewCards.tsx:54 |
| getAdminRevenueChart | GET | subscriptions/access/revenue/chart/ | frontend/redux/services/admin/adminRevenueApi.ts:62 | یافت نشد |
| getAdminSongs | GET | /access/songs/?${searchParams.toString()} | frontend/redux/services/admin/adminSongsApi.ts:153 | frontend/components/Admin/DashboardOverviewCards.tsx:76 |
| getAdminSong | GET | /access/songs/${id}/ | frontend/redux/services/admin/adminSongsApi.ts:207 | یافت نشد |
| createAdminSong | POST | /access/songs/create/ | frontend/redux/services/admin/adminSongsApi.ts:235 | یافت نشد |
| updateAdminSong | PATCH | /access/songs/${id}/update/ | frontend/redux/services/admin/adminSongsApi.ts:251 | یافت نشد |
| toggleAdminSongPublished | PATCH | /access/songs/${id}/toggle-published/ | frontend/redux/services/admin/adminSongsApi.ts:277 | یافت نشد |
| toggleAdminSongVerified | PATCH | /access/songs/${id}/toggle-verified/ | frontend/redux/services/admin/adminSongsApi.ts:299 | یافت نشد |
| getAdminSubscriptions | GET | /subscriptions/access/subscriptions/?${params.toString()} | frontend/redux/services/admin/adminSubscriptionsApi.ts:62 | یافت نشد |
| getAdminUsers | GET | /permissions/admin/users/?${params.toString()} | frontend/redux/services/admin/adminUsersApi.ts:62 | frontend/features/admin/hooks/useDashboard.ts:13 |
| createAdminUser | POST | /permissions/admin/users/create/ | frontend/redux/services/admin/adminUsersApi.ts:112 | یافت نشد |
| getAdminUser | GET | /permissions/admin/users/${id}/ | frontend/redux/services/admin/adminUsersApi.ts:141 | یافت نشد |
| updateAdminUser | PUT | /permissions/admin/users/${id}/update/ | frontend/redux/services/admin/adminUsersApi.ts:172 | یافت نشد |
| toggleUserActive | PATCH | /permissions/admin/users/${id}/toggle-active/ | frontend/redux/services/admin/adminUsersApi.ts:211 | frontend/features/admin/hooks/useDashboard.ts:22 |
| getArtistSEO | GET | seo/artist/${encodeURIComponent(artistname)}/ | frontend/redux/services/admin/seoApiSlice.ts:52 | یافت نشد |
| getPlayerAds | GET | ads/advertisements/?placement=PLAYER | frontend/redux/services/adsApiSlice.ts:23 | frontend/entities/artist/hooks/useAudioPlayer.ts:233 |
| registerAdImpression | POST | ads/advertisements/${body.ad_id}/impression/ | frontend/redux/services/adsApiSlice.ts:32 | frontend/components/player/AudioAd.tsx:41 |
| registerAdClick | POST | ads/advertisements/${body.ad_id}/click/ | frontend/redux/services/adsApiSlice.ts:57 | frontend/components/player/AudioAd.tsx:44 |
| artists | GET | artists/ | frontend/redux/services/artistApislice.ts:172 | frontend/components/FilterSlider/FilterSlider.tsx:36, frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:29 |
| artistDetail | GET | artists/${artistname}/ | frontend/redux/services/artistApislice.ts:176 | frontend/app/artist/[artistname]/ArtistDetail.tsx:35, frontend/components/Artist/ArtistButtons/IconShortClip.tsx:21 |
| getSongPlayer | GET | player/${unique_id}/ | frontend/redux/services/artistApislice.ts:180 | frontend/entities/artist/hooks/usePlaySong.ts:11 |
| listenSong | POST | player/${id}/listen/ | frontend/redux/services/artistApislice.ts:184 | frontend/entities/artist/hooks/useListenTracker.ts:23 |
| getBigCardArtists | GET | /big-card-artists/ | frontend/redux/services/artistApislice.ts:202 | frontend/components/FilterSlider/FilterSlider.tsx:52 |
| getFreshTrack | GET | fresh-tracks/ | frontend/redux/services/artistApislice.ts:206 | frontend/app/freshtrack/page.tsx:8, frontend/components/FilterSlider/FilterSlider.tsx:40 |
| getTredingTrack | GET | trending/ | frontend/redux/services/artistApislice.ts:210 | frontend/app/trending/page.tsx:9, frontend/components/FilterSlider/FilterSlider.tsx:44 |
| getPopularAlbum | GET | albums/popular/ | frontend/redux/services/artistApislice.ts:214 | frontend/components/FilterSlider/FilterSlider.tsx:48 |
| getPopularAlbumDetail | GET | albums/popular/detail/?title=${albums}&artist=${artist} | frontend/redux/services/artistApislice.ts:218 | frontend/app/popular-albums/[artist]/[albums]/page.tsx:14 |
| getAlbumDetail | GET | album/${artist}/${albums}/ | frontend/redux/services/artistApislice.ts:229 | frontend/app/album/[artistname]/[album_name]/page.tsx:22 |
| getArtistsList | GET | /artistslist/ | frontend/redux/services/artistApislice.ts:240 | frontend/app/auth/register/page.tsx:61, frontend/app/google/callback/page.tsx:57, frontend/components/Library/AddArtistModal.tsx:20 |
| getAlbumsList | GET | /albums/ | frontend/redux/services/artistApislice.ts:244 | یافت نشد |
| getFavArtists | GET | me/favorite-artists/ | frontend/redux/services/artistApislice.ts:252 | frontend/app/library/page.tsx:41, frontend/components/ArtistMiniCard/ArtistMiniCard.tsx:25, frontend/components/FilterSlider/FilterSlider.tsx:27, frontend/components/Library/AddArtistModal.tsx:21 |
| addFavArtist | POST | me/favorite-artists/ | frontend/redux/services/artistApislice.ts:257 | frontend/components/Library/AddArtistModal.tsx:23 |
| removeFavArtist | DELETE | me/favorite-artists/ | frontend/redux/services/artistApislice.ts:268 | frontend/components/Library/AddArtistModal.tsx:24 |
| getShortVideo | GET | shorts/explore/ | frontend/redux/services/artistApislice.ts:283 | frontend/app/search/page.tsx:12, frontend/features/explore/hooks/useExploreVideos.ts:12, frontend/features/explore/hooks/useShortVideo.ts:19 |
| getShortVideoDetail | GET | shorts/${unique_id}/ | frontend/redux/services/artistApislice.ts:290 | frontend/features/explore/ui/reels-viewer.tsx:79 |
| getArtistSubscriptionPlan | GET | /subscriptions/artists/${artistname}/subscription/ | frontend/redux/services/artistApislice.ts:304 | frontend/app/artist/[artistname]/ArtistDetail.tsx:45 |
| createArtistSubscriptionPlan | POST | /subscriptions/artists/${artistname}/subscription/ | frontend/redux/services/artistApislice.ts:324 | یافت نشد |
| requestSongSubscription | POST | /subscriptions/artists/subscription/tracks/${song_id}/ | frontend/redux/services/artistApislice.ts:365 | یافت نشد |
| approveSongSubscription | POST | /subscriptions/artists/subscription/tracks/${song_id}/approval/ | frontend/redux/services/artistApislice.ts:388 | یافت نشد |
| getSongSubscriptionStatus | GET | /subscriptions/artists/subscription/tracks/${song_id}/status/ | frontend/redux/services/artistApislice.ts:417 | یافت نشد |
| getSongSubscriptionAccess | GET | /subscriptions/songs/${song_id}/subscription/access/ | frontend/redux/services/artistApislice.ts:445 | frontend/app/artist/[artistname]/ArtistDetail.tsx:72, frontend/components/Artist/ArtistTabs/MusicRowCard.tsx:49, frontend/entities/artist/hooks/useAudioCore.ts:24, frontend/entities/artist/hooks/useAudioPlayer.ts:104, frontend/entities/artist/hooks/useAudioPlayer.ts:115 |
| purchaseArtistSubscription | POST | /subscriptions/artists/${artistname}/subscription/purchase/ | frontend/redux/services/artistApislice.ts:469 | frontend/app/artist/[artistname]/ArtistDetail.tsx:88 |
| artistSongPages | GET | پویا | frontend/redux/services/artistContentApiSlice.ts:18 | frontend/app/artist/discography/[artistname]/songs/page.tsx:24 |
| artistAlbumPages | GET | پویا | frontend/redux/services/artistContentApiSlice.ts:22 | frontend/app/artist/discography/[artistname]/albums/page.tsx:22 |
| getArtistSongs | GET | /artists/${artistname}/songs/ | frontend/redux/services/artistContentApiSlice.ts:27 | یافت نشد |
| getArtistAlbums | GET | /artists/${artistname}/albums/ | frontend/redux/services/artistContentApiSlice.ts:35 | frontend/components/Artist/ArtistButtons/ArtistPopularRelease.tsx:25 |
| retrieveUser | GET | /users/me/ | frontend/redux/services/authApiSlice.ts:108 | یافت نشد |
| login | POST | /jwt/create/ | frontend/redux/services/authApiSlice.ts:117 | frontend/app/auth/register/page.tsx:54, frontend/hooks/authhooks/use-login.ts:37 |
| googleTokenLogin | POST | /google/login/ | frontend/redux/services/authApiSlice.ts:150 | frontend/app/google/callback/page.tsx:48, frontend/shared/OAuthButton/OAuthButton.tsx:129 |
| completeGoogleProfile | POST | /google/complete-profile/ | frontend/redux/services/authApiSlice.ts:181 | frontend/app/google/callback/page.tsx:51 |
| register | POST | /users/ | frontend/redux/services/authApiSlice.ts:198 | frontend/app/auth/register/page.tsx:53 |
| verify | POST | /jwt/verify/ | frontend/redux/services/authApiSlice.ts:215 | frontend/hooks/authhooks/use-verify.ts:20 |
| logout | POST | /logout/ | frontend/redux/services/authApiSlice.ts:232 | frontend/app/settings/page.tsx:50, frontend/shared/MenuBar/MenuBar.tsx:75 |
| resetPassword | POST | /users/reset_password/ | frontend/redux/services/authApiSlice.ts:251 | frontend/app/reset-password/page.tsx:7 |
| resetPasswordConfirm | POST | /users/reset_password_confirm/ | frontend/redux/services/authApiSlice.ts:268 | frontend/app/reset-password/[uid]/[token]/page.tsx:10 |
| featuredartists | GET | artists/featured/ | frontend/redux/services/featuredartistApiSlice.ts:5 | یافت نشد |
| followArtist | POST | /artists/${artist_id}/follow/ | frontend/redux/services/followApiSlice.ts:6 | frontend/components/Artist/ArtistButtons/FollowButton.tsx:60 |
| getArtistFollowers | GET | /artists/${artist_id}/followers/ | frontend/redux/services/followApiSlice.ts:13 | یافت نشد |
| isFollowing | GET | /artists/${artist_id}/is-following/ | frontend/redux/services/followApiSlice.ts:17 | frontend/components/Artist/ArtistButtons/FollowButton.tsx:46 |
| getUserFollowing | GET | /artists/following/ | frontend/redux/services/followApiSlice.ts:21 | یافت نشد |
| getSongbyGenre | GET | /genres/browse/${genre}/ | frontend/redux/services/genreApiSlice.ts:26 | frontend/app/search/genre/[genrename]/page.tsx:30 |
| getAllGenre | GET | /genres/browse/?_t=${Date.now()} | frontend/redux/services/genreApiSlice.ts:58 | frontend/features/explore/ExploreCatalog.tsx:15, frontend/components/Search/SearchFilter/SearchFilterAllCard.tsx:81 |
| toggleLikeSong | POST | songs/${uuid}/like/ | frontend/redux/services/likedSongs.ts:7 | frontend/app/track/[unique_id]/TrackDetail.tsx:88, frontend/shared/ui/BottomSheet/MusicOptionsSheet.tsx:44 |
| getLikedSongs | GET | liked-songs/ | frontend/redux/services/likedSongs.ts:35 | frontend/app/library/LikedSongs/AddLikeSongs/page.tsx:24, frontend/app/library/LikedSongs/page.tsx:17 |
| getLikedStatus | GET | songs/liked/status/ | frontend/redux/services/likedSongs.ts:40 | frontend/app/track/[unique_id]/TrackDetail.tsx:93, frontend/shared/ui/BottomSheet/MusicOptionsSheet.tsx:47 |
| getNotifications | GET | /permissions/notifications/ | frontend/redux/services/notificationsApi.ts:20 | frontend/app/notifications/page.tsx:75, frontend/app/profile/page.tsx:28, frontend/shared/MenuBar/MenuBar.tsx:70 |
| markNotificationRead | PATCH | /permissions/notifications/${id}/read/ | frontend/redux/services/notificationsApi.ts:25 | frontend/app/notifications/page.tsx:78 |
| markAllNotificationsRead | PATCH | /permissions/notifications/read-all/ | frontend/redux/services/notificationsApi.ts:36 | frontend/app/notifications/page.tsx:81 |
| deleteNotification | DELETE | /permissions/notifications/${id}/ | frontend/redux/services/notificationsApi.ts:44 | frontend/app/notifications/page.tsx:84 |
| subscribeToPush | POST | /permissions/push-subscriptions/ | frontend/redux/services/notificationsApi.ts:52 | یافت نشد |
| deletePushSubscription | DELETE | /permissions/push-subscriptions/${id}/ | frontend/redux/services/notificationsApi.ts:63 | یافت نشد |
| createPlaylist | POST | /playlists/ | frontend/redux/services/playlistApiSlice.ts:31 | frontend/app/library/page.tsx:59 |
| addTrackToPlaylist | POST | /playlists/${playlistId}/add-track/ | frontend/redux/services/playlistApiSlice.ts:44 | frontend/components/Library/PlaylistSelectorSheet.tsx:27 |
| removeTrackFromPlaylist | POST | /playlists/${playlistId}/remove-track/ | frontend/redux/services/playlistApiSlice.ts:71 | frontend/components/Artist/ArtistTabs/OptionCardMusic.tsx:33 |
| getUserPlaylists | GET | /playlists/ | frontend/redux/services/playlistApiSlice.ts:98 | frontend/app/library/page.tsx:44, frontend/components/Library/PlaylistSelectorSheet.tsx:24, frontend/components/MusicFilterSlider/RecentMusics.tsx:12 |
| getPlaylistById | GET | /playlists/${playlistId}/ | frontend/redux/services/playlistApiSlice.ts:119 | frontend/app/library/playlist/[unique_id]/page.tsx:27 |
| getBeats | GET | /beats/ | frontend/redux/services/producerApiSlice.ts:241 | frontend/app/(marketplace)/beats/page.tsx:78, frontend/app/browse/albums/page.tsx:12 |
| getBeatDetail | GET | /beats/${id}/ | frontend/redux/services/producerApiSlice.ts:299 | frontend/app/(marketplace)/beats/[id]/page.tsx:41 |
| buyBeat | POST | /beats/${beat_id}/buy/ | frontend/redux/services/producerApiSlice.ts:333 | frontend/app/(marketplace)/beats/[id]/page.tsx:51 |
| getProducers | GET | /producers/ | frontend/redux/services/producerApiSlice.ts:379 | frontend/app/(marketplace)/producers/page.tsx:26 |
| getProducerProfile | GET | /producers/${uuid}/ | frontend/redux/services/producerApiSlice.ts:409 | frontend/app/(marketplace)/producers/[uuid]/page.tsx:52 |
| getProducerBeats | GET | /producers/${uuid}/beats/ | frontend/redux/services/producerApiSlice.ts:437 | frontend/app/(marketplace)/producers/[uuid]/page.tsx:57 |
| getMyBeatPurchases | GET | /my/purchases/ | frontend/redux/services/producerApiSlice.ts:490 | frontend/app/(marketplace)/beats/[id]/page.tsx:48, frontend/app/(marketplace)/purchases/page.tsx:20 |
| downloadBeat | GET | /purchases/${purchase_id}/download/ | frontend/redux/services/producerApiSlice.ts:512 | frontend/app/(marketplace)/beats/[id]/page.tsx:56, frontend/app/(marketplace)/purchases/page.tsx:25 |
| changePassword | POST | /permissions/change-password/ | frontend/redux/services/profileApiSlice.ts:7 | frontend/app/settings/change-password/page.tsx:34 |
| getMyProfile | GET | /permissions/profile/ | frontend/redux/services/profileApiSlice.ts:26 | frontend/app/profile/page.tsx:25, frontend/app/settings/edit-profile/page.tsx:27, frontend/shared/NavSlider/AccountButton.tsx:12 |
| updateMyProfile | PATCH | /permissions/profile/ | frontend/redux/services/profileApiSlice.ts:35 | frontend/app/settings/edit-profile/page.tsx:34 |
| getSearch | GET | /search/ | frontend/redux/services/searchFilterApislice.ts:5 | frontend/features/explore/ExploreCatalog.tsx:16, frontend/components/Search/SearchHeaders/SearchInputSection.tsx:25 |
| shortVideoLike | POST | /short-videos/${uuid}/like/ | frontend/redux/services/shortApi.ts:55 | frontend/features/explore/hooks/useVideoLikes.ts:17 |
| getShortVideoComments | GET | /short-videos/${uuid}/comments/ | frontend/redux/services/shortApi.ts:76 | frontend/features/explore/hooks/useVideoComments.ts:48 |
| createShortVideoComment | POST | /short-videos/${uuid}/comments/ | frontend/redux/services/shortApi.ts:102 | frontend/features/explore/hooks/useVideoComments.ts:58 |
| deleteShortVideoComment | DELETE | /short-video-comments/${commentId}/ | frontend/redux/services/shortApi.ts:131 | frontend/features/explore/hooks/useVideoComments.ts:61 |
| shortVideoCommentLike | POST | /short-video-comments/${commentId}/like/ | frontend/redux/services/shortApi.ts:163 | frontend/features/explore/hooks/useVideoComments.ts:64 |
| shortVideoShare | POST | /short-videos/${uuid}/share/ | frontend/redux/services/shortApi.ts:184 | frontend/features/explore/hooks/useReelsShare.ts:25, frontend/features/explore/ui/reels-viewer.tsx:46 |
| playSong | POST | /songs/${songId}/play/ | frontend/redux/services/songApiSlice.ts:38 | یافت نشد |
| getRecentlyPlayed | GET | /recently-played/ | frontend/redux/services/songApiSlice.ts:45 | frontend/app/library/LikedSongs/AddLikeSongs/page.tsx:36, frontend/components/MusicFilterSlider/RecentMusics.tsx:13 |
| getForYou | GET | /recommendations/for-you/ | frontend/redux/services/songApiSlice.ts:49 | frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:34 |
| getCategoryRecommendations | GET | /tt/recommendations/categories/ | frontend/redux/services/songApiSlice.ts:54 | frontend/components/MusicFilterSlider/MusicFilterSlider.tsx:39 |
| getSongDetail | GET | tracks/${uniqueId}/ | frontend/redux/services/songApiSlice.ts:58 | frontend/app/track/[unique_id]/TrackDetail.tsx:68 |
| getsongid | GET | /artist/${id}/ | frontend/redux/services/songidApi.ts:5 | یافت نشد |
| getsongs | GET | /songs/ | frontend/redux/services/songsApiSlice.ts:5 | یافت نشد |
| getSubscriptionPlans | GET | subscriptions/plans/ | frontend/redux/services/subscriptionApiSlice.ts:37 | frontend/app/browse/trackpacks/page.tsx:33 |
| getMySubscription | GET | subscriptions/me/ | frontend/redux/services/subscriptionApiSlice.ts:52 | frontend/app/browse/trackpacks/page.tsx:23 |
| purchaseSubscription | POST | subscriptions/purchase/ | frontend/redux/services/subscriptionApiSlice.ts:72 | frontend/app/browse/trackpacks/page.tsx:44 |
| getSuggestSong | GET | recommendations/suggest/${uuid}/ | frontend/redux/services/suggestApiSlice.ts:5 | frontend/app/library/LikedSongs/AddLikeSongs/page.tsx:33 |
| createSupportRequest | POST | /permissions/support/ | frontend/redux/services/supportApi.ts:26 | frontend/app/home/page.tsx:41 |
| getviews | GET | /view/?query=${view} | frontend/redux/services/viewApiSlice.ts:6 | یافت نشد |
| postviews | POST | api/view/?query=${query} | frontend/redux/services/viewApiSlice.ts:10 | یافت نشد |

## تمام صفحات و Rewriteها

- frontend/app/(marketplace)/beats/[id]/page.tsx
- frontend/app/(marketplace)/beats/page.tsx
- frontend/app/(marketplace)/producers/[uuid]/page.tsx
- frontend/app/(marketplace)/producers/page.tsx
- frontend/app/(marketplace)/purchases/page.tsx
- frontend/app/album/[artistname]/[album_name]/page.tsx
- frontend/app/artist/[artistname]/page.tsx
- frontend/app/artist/discography/[artistname]/albums/page.tsx
- frontend/app/artist/discography/[artistname]/page.tsx
- frontend/app/artist/discography/[artistname]/songs/page.tsx
- frontend/app/auth/favorite-artist/page.tsx
- frontend/app/auth/login/page.tsx
- frontend/app/auth/register/page.tsx
- frontend/app/browse/albums/page.tsx
- frontend/app/browse/music/page.tsx
- frontend/app/browse/page.tsx
- frontend/app/browse/trackpacks/page.tsx
- frontend/app/design/[frame]/page.tsx
- frontend/app/design/page.tsx
- frontend/app/explore/page.tsx
- frontend/app/freshtrack/page.tsx
- frontend/app/google/callback/page.tsx
- frontend/app/home/page.tsx
- frontend/app/library/LikedSongs/AddLikeSongs/page.tsx
- frontend/app/library/LikedSongs/page.tsx
- frontend/app/library/page.tsx
- frontend/app/library/playlist/[unique_id]/page.tsx
- frontend/app/notifications/page.tsx
- frontend/app/offline/page.tsx
- frontend/app/page.tsx
- frontend/app/popular-albums/[artist]/[albums]/page.tsx
- frontend/app/profile/page.tsx
- frontend/app/reset-password/[uid]/[token]/page.tsx
- frontend/app/reset-password/page.tsx
- frontend/app/search/genre/[genrename]/page.tsx
- frontend/app/search/page.tsx
- frontend/app/sell/page.tsx
- frontend/app/settings/about-us/page.tsx
- frontend/app/settings/change-password/page.tsx
- frontend/app/settings/edit-profile/page.tsx
- frontend/app/settings/page.tsx
- frontend/app/settings/privacy-policy/page.tsx
- frontend/app/track/[unique_id]/page.tsx
- frontend/app/trending/page.tsx

| Route | فریم |
|---|---|
| / | home |
| /home | home |
| /browse | home |
| /explore | explore |
| /browse/music | categories |
| /search/genre/:genrename | categories |
| /shorts | shorts |
| /shorts/:uuid | shorts-player |
| /library | library |
| /library/playlist/:unique_id | playlist |
| /trending | trends |
| /top-charts | top-charts |
| /recently-played | recently-played |
| /auth/login | login |
| /auth/register | register |
| /auth/otp | otp |
| /auth/favorite-artist | onboarding |
| /notifications | notifications |
| /profile | profile |
| /settings | account-menu |
| /settings/edit-profile | profile |
| /settings/change-password | security |
| /artist/discography/:artistname | artist |
| /artist/discography/:artistname/songs | artist-tracks |
| /artist/:artistname | artist |
| /album/:artistname/:album_name | album |
| /track/:unique_id | now-playing |
| /popular-albums/:artist/:albums | album |
| /store | store |
| /live | live |
| /subscription | subscription |
| /cart | cart |
| /checkout | checkout |

| فریم | منبع محتوای اصلی |
|---|---|
| shorts | JSON ثابت / DesignLayer |
| register | RTK یا فرم متصل |
| top-charts | JSON ثابت / DesignLayer |
| library | JSON ثابت / DesignLayer |
| onboarding | JSON ثابت / DesignLayer |
| login | RTK یا فرم متصل |
| otp | JSON ثابت / DesignLayer |
| checkout | JSON ثابت / DesignLayer |
| cart | JSON ثابت / DesignLayer |
| live | JSON ثابت / DesignLayer |
| subscription | JSON ثابت / DesignLayer |
| store | JSON ثابت / DesignLayer |
| shorts-player | JSON ثابت / DesignLayer |
| artist | JSON ثابت / DesignLayer |
| artist-tracks | JSON ثابت / DesignLayer |
| header-notifications | JSON ثابت / DesignLayer |
| explore | RTK یا فرم متصل |
| security-logs | JSON ثابت / DesignLayer |
| now-playing | JSON ثابت / DesignLayer |
| artist-shorts | JSON ثابت / DesignLayer |
| recently-played | JSON ثابت / DesignLayer |
| categories | JSON ثابت / DesignLayer |
| categories-alt | JSON ثابت / DesignLayer |
| moods | JSON ثابت / DesignLayer |
| notifications | JSON ثابت / DesignLayer |
| profile | JSON ثابت / DesignLayer |
| security | JSON ثابت / DesignLayer |
| account-menu | JSON ثابت / DesignLayer |
| stream-quality | JSON ثابت / DesignLayer |
| trends | JSON ثابت / DesignLayer |
| premium | JSON ثابت / DesignLayer |
| popular-artists | JSON ثابت / DesignLayer |
| devices | JSON ثابت / DesignLayer |
| product | JSON ثابت / DesignLayer |
| invoices | JSON ثابت / DesignLayer |
| home | JSON ثابت / DesignLayer |
| album | JSON ثابت / DesignLayer |
| orders | JSON ثابت / DesignLayer |
| artist-about | JSON ثابت / DesignLayer |
| playlist | JSON ثابت / DesignLayer |
| notification-settings | JSON ثابت / DesignLayer |
| fan-club | JSON ثابت / DesignLayer |
| now-playing-mobile-overlay | JSON ثابت / DesignLayer |
| explore-mobile | RTK یا فرم متصل |
| home-mobile | JSON ثابت / DesignLayer |
| now-playing-mobile-lyrics | JSON ثابت / DesignLayer |
| shorts-mobile | JSON ثابت / DesignLayer |

## اولویت توسعه و شکاف‌های قرارداد

1. ابتدا مسیرهای کاربر، آلبوم، ترک، اعلان و پلی‌لیست را با یک حساب تست و داده‌ای با شناسه مشخص از Route اصلی آزمایش کنید. عمومی بودن /design و ورود اجباری در برخی aliasها یکسان نیست.
2. viewApiSlice برای POST مسیر api/view را روی baseUrl شامل /api/ می‌سازد. songsApiSlice مسیر songs/، songidApi مسیر artist/<id>/ و featuredartistApiSlice مسیر artists/featured/ را هدف می‌گیرند. آخری ممکن است به جزئیات هنرمندی به نام featured resolve شود. برای این قراردادها handler اختصاصی متناظر یافت نشد.
3. APIهای مدیریت محتوا مانند POST artist/albums/create/ و artist/shorts/create/ را در پنل هنرمند با نقش مالک عرضه کنید. GET dashboard/<artistname>/followers-chart/ به صفحهٔ آمار هنرمند مربوط است. برای عملیات سیستمی SEO و ثبت impression صفحه مستقل لازم نیست.
4. برای مرچ، مدل محصول وابسته به Artist و موجودی و سفارش لازم است؛ GET/POST محصولات و PATCH/DELETE با مجوز مالک. برای کنسرت، مدل رویداد وابسته به هنرمند، GET جزئیات، POST زمان‌بندی و صدور دسترسی کوتاه‌عمر پخش لازم است. برای نشست دونفره POST دعوت/پیوستن و کانال مجاز WebSocket برای وضعیت پخش لازم است. برای کیفیت، مدل rendition وابسته به Songs و GET نسخه‌های مجاز لازم است. این عملیات پیشنهادی هستند.
5. آزمون با Postgres، دادهٔ ساختگی و JWT معتبر باید پاسخ، pagination، خطاهای 401/403، تغییر پایدار پس از نوشتن و محدودیت مالکیت را پوشش دهد.

## فاز ۵ — دسترسی به عملیات از مسیر اصلی

جدول‌های قبل snapshot ممیزی پیش از تغییر هستند. شمارش زیر فریم‌های مستقیم را از مسیرهای محصول جدا می‌کند. مسیرهای محصول نگاشت‌شده بدنهٔ صفحهٔ عملیاتی خود را داخل Header و Sidebar مشترک Milify اجرا می‌کنند. تطبیق جزئیات بدنه با لایه‌های Figma باقی است.

| قابلیت | مسیر محصول و UI | API و Hook | احراز هویت و آزمون |
|---|---|---|---|
| ورود و ثبت‌نام | کارت Figma در مسیرهای auth | همان useLogin، useLoginMutation و useRegisterMutation | نشست جدید در Django تأیید نشده |
| پروفایل و امنیت | profile، settings و زیرصفحات، پوستهٔ مشترک | useGetMyProfileQuery، useUpdateMyProfileMutation، useChangePasswordMutation | Proxy قبلی برقرار است. خواندن و نوشتن زنده آزموده نشده |
| کتابخانه، پلی‌لیست و پسندیده‌ها | library، playlists، liked-songs و مسیرهای قدیمی، پوستهٔ مشترک | useGetUserPlaylistsQuery، useCreatePlaylistMutation، useGetPlaylistByIdQuery، useGetLikedSongsQuery | Proxy فعال. رکورد پسندیده شامل id، song و created_at است |
| آلبوم، ترک، هنرمند و دنبال‌کردن | مسیرهای پویای موجود با پارامتر و بدنهٔ واقعی | useGetAlbumDetailQuery، useGetSongDetailQuery و APIهای Artist و Follow | شناسه‌های واقعی و مجوز پخش زنده تأیید نشده‌اند. albums/[id] اضافه نشده |
| اعلان‌ها | notifications با صفحهٔ دارای عملیات در پوستهٔ مشترک | useGetNotificationsQuery، useMarkNotificationReadMutation، useMarkAllNotificationsReadMutation، useDeleteNotificationMutation | Proxy فعال. تغییر وضعیت روی دادهٔ واقعی آزموده نشده |
| Explore و Search | ExploreCatalog در مسیر explore، جست‌وجوی قبلی در search | useGetSearchQuery و useGetAllGenreQuery | Proxy مسیرهای اصلی را محافظت می‌کند. صفحه‌بندی و پیشنهاد شخصی در Explore باقی است |
| تاریخچهٔ پخش | recently-played با فهرست قابل پخش، بارگیری، خطا، تلاش دوباره و حالت خالی | useGetRecentlyPlayedQuery، مطابق RecentlyPlayedSerializer | Proxy فعال و API نیازمند JWT است |
| شورتز | shorts با مرورگر ویدئوی قبلی Explore | ExploreGrid و ReelsViewer با سرویس Shorts | Proxy فعال. پیوند مستقیم shorts/:uuid هنوز پیش‌نمایش است |
| اشتراک | subscription به browse/trackpacks هدایت می‌شود | useGetSubscriptionPlansQuery، useGetMySubscriptionQuery، usePurchaseSubscriptionMutation | مسیر مقصد محافظت می‌شود. خرید زنده آزموده نشده |
| Beat و تولیدکننده | beats، producers و purchases در پوستهٔ مشترک | سرویس producerApiSlice موجود | Proxy قبلی برقرار است. خرید و دانلود زنده آزموده نشده |
| Wallet و Ads | UI کاربر و قراردادهای پیشین | سرویس‌های موجود | اتصال جدید در این فاز ندارد |

۴ فریم مستقیم از ۴۷ فریم مصرف API یا فرم واقعی در سورس دارند. هر ۴ از نظر اجرای کامل ناقص یا تأییدنشده‌اند. ۴۳ فریم مستقیم هنوز محتوای اصلی ثابت دارند. تعداد فریم‌هایی که اتصالشان به Django از ابتدا تا انتها تأیید شد صفر است. مدل، API و Migration تازه‌ای ایجاد نشد. بررسی Django با خطای نبود بستهٔ Django متوقف شد.

### حذف داشبوردهای Frontend

مسیر صفحهٔ اختصاصی Admin یا Artist Dashboard در درخت Next.js پیدا نشد. شاخهٔ رندر /admin در RootClientLayout و لینک‌های پنل به users، artists، songs، playlists، subscriptions، payments، revenue، advertisements و settings از طریق حذف کامپوننت‌های بدون مصرف پاک شدند. فایل‌های حذف‌شده در frontend/components/Admin شامل AdminHeader، AdminSideBar، DashboardCard، DashboardHeader، DashboardOverviewCards، DashboardStatCard، DashboardStats، MetricRow و RecentUsersTable هستند. useDashboard، formatDate اختصاصی و use-login-admin نیز حذف شدند. Django Admin و endpointهای Backend و Sliceهای سرویس باقی هستند.

TypeScript و Build تولیدی موفق شدند. Jest هر ۶ تست موجود را گذراند. Playwright نتوانست Chromium را اجرا کند چون فایل اجرایی واقعی بسته در محیط موجود نبود. هیچ پاسخ زندهٔ Django یا نشست معتبر برای این تغییرات تأیید نشده است.

## فاز ۶ — وضعیت فریم‌ها و قابلیت‌ها

Wallet از GET /api/permissions/profile/ موجودی را می‌خواند. API مصرف‌کننده برای تاریخچه یا شارژ کیف پول پیدا نشد. Ads از GET /api/ads/advertisements/ فهرست فعال را می‌خواند. مدیریت تبلیغ و ثبت رویدادهای جدید در این صفحه اضافه نشده‌اند. پنل آمار هنرمند از GET /api/dashboard/<artistname>/ و GET /api/dashboard/<artistname>/followers-chart/ استفاده می‌کند. درآمد نمایش‌داده‌شده برآورد Serializer است. مجوز مالکیت هنرمند در Backend این دو View تأیید نشده است.

فریم‌های هدایت‌شده بدنهٔ عملیاتی مسیر مقصد را نمایش می‌دهند. تطبیق بدنه با لایه‌های اصلی Figma همچنان باز است. ستون Form Functional اتصال فرم در سورس را گزارش می‌کند.

| فریم | Static | Mock | API Connected | Form Functional | End-to-End Verified | توضیح |
|---|---|---|---|---|---|---|
| shorts | خیر | خیر | بله، در مقصد | — | خیر | /shorts |
| register | خیر | ترکیبی | بله | در سورس | خیر | فرم یا کاتالوگ API در سورس |
| top-charts | بله | بله | خیر | — | خیر | API ترند موجود است؛ قرارداد جدول رتبه‌بندی مستقل بررسی نشده |
| library | خیر | خیر | بله، در مقصد | در سورس | خیر | /library |
| onboarding | بله | بله | خیر | — | خیر | API علایق موجود است؛ خود فریم هنوز وصل نیست |
| login | خیر | ترکیبی | بله | در سورس | خیر | فرم یا کاتالوگ API در سورس |
| otp | بله | بله | خیر | — | خیر | API OTP پیامکی پیدا نشد |
| checkout | بله | بله | خیر | — | خیر | API پرداخت اشتراک معادل تسویهٔ مرچ نیست |
| cart | بله | بله | خیر | — | خیر | API سبد مرچ ندارد |
| live | بله | بله | خیر | — | خیر | سرویس رویداد و پخش زنده موجود نیست |
| subscription | خیر | خیر | بله، در مقصد | در سورس | خیر | /browse/trackpacks |
| store | بله | بله | خیر | — | خیر | API Beat معادل مرچ نیست |
| shorts-player | بله | بله | خیر | — | خیر | اتصال شناسه به ویدئو هنوز انجام نشده |
| artist | بله | بله | خیر | — | خیر | نام هنرمند لازم است؛ /artist/[artistname] |
| artist-tracks | بله | بله | خیر | — | خیر | نام هنرمند لازم است؛ صفحهٔ دیسکوگرافی |
| header-notifications | خیر | خیر | بله، در مقصد | — | خیر | /notifications |
| explore | خیر | خیر | بله | — | خیر | فرم یا کاتالوگ API در سورس |
| security-logs | بله | بله | خیر | — | خیر | API گزارش امنیتی کاربر پیدا نشد |
| now-playing | بله | بله | خیر | — | خیر | شناسهٔ ترک لازم است؛ /track/[unique_id] |
| artist-shorts | بله | بله | خیر | — | خیر | نام هنرمند و ویدئوهای همان هنرمند لازم است |
| recently-played | خیر | خیر | بله، در مقصد | — | خیر | /recently-played |
| categories | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| categories-alt | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| moods | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| notifications | خیر | خیر | بله، در مقصد | — | خیر | /notifications |
| profile | خیر | خیر | بله، در مقصد | — | خیر | /profile |
| security | خیر | خیر | بله، در مقصد | در سورس | خیر | /settings/change-password |
| account-menu | خیر | خیر | بله، در مقصد | — | خیر | /settings |
| stream-quality | بله | بله | خیر | — | خیر | نسخه‌های متعدد فایل صوتی در API موجود نیست |
| trends | خیر | خیر | بله، در مقصد | — | خیر | /trending |
| premium | خیر | خیر | بله، در مقصد | در سورس | خیر | /browse/trackpacks |
| popular-artists | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| devices | بله | بله | خیر | — | خیر | API دستگاه‌های کاربر پیدا نشد |
| product | بله | بله | خیر | — | خیر | کاتالوگ مرچ ندارد |
| invoices | بله | بله | خیر | — | خیر | API فاکتور کاربر پیدا نشد؛ /wallet فقط موجودی می‌دهد |
| home | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| album | بله | بله | خیر | — | خیر | هنرمند و عنوان لازم‌اند؛ /album/[artistname]/[album_name] |
| orders | بله | بله | خیر | — | خیر | API سفارش مرچ ندارد |
| artist-about | بله | بله | خیر | — | خیر | دادهٔ بیوگرافی در Artist API؛ تب فریم متصل نشده |
| playlist | بله | بله | خیر | — | خیر | شناسه لازم است؛ /library/playlist/[unique_id] |
| notification-settings | بله | بله | خیر | — | خیر | API خواندن/حذف اعلان و ثبت Web Push موجود است؛ فرم تنظیمات متصل نیست |
| fan-club | بله | بله | خیر | — | خیر | API Follow و اشتراک هنرمند موجودند؛ تعاملات کلاب متصل نیست |
| now-playing-mobile-overlay | بله | بله | خیر | — | خیر | ترک یا صف فعال لازم است |
| explore-mobile | خیر | خیر | بله | — | خیر | فرم یا کاتالوگ API در سورس |
| home-mobile | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| now-playing-mobile-lyrics | بله | بله | خیر | — | خیر | ترک یا صف فعال لازم است |
| shorts-mobile | خیر | خیر | بله، در مقصد | — | خیر | /shorts |

Build تولیدی و مرحله TypeScript موفق بودند و هر ۶ تست Jest گذشتند. روی سرور تولیدی محلی /ads و /design/explore پاسخ ۲۰۰ دادند، /wallet و /artist-dashboard/check برای کاربر بدون نشست به ورود هدایت شدند و /design/library به /library هدایت شد. این پاسخ‌ها فقط رفتار HTTP مسیرهای Next.js را تأیید می‌کنند. manage.py check به دلیل نصب نبودن Django متوقف شد. درخواست واقعی به DRF، نشست معتبر و عملیات CRUD در مرورگر تأیید نشدند.


## فاز ۷ — وضعیت نهایی هر فریم

پنل هنرمند **Deferred** است. رفتار فاز ۶ حفظ شد. اعتبارسنجی مالکیت و دسترسی مالی در Django هنوز تأیید نشده است.

### Wallet

`GET /api/permissions/profile/` موجودی فعلی را می‌دهد. مدل‌های WalletTransaction و Payment وجود دارند و خرید اشتراک از موجودی استفاده می‌کند. Endpoint عمومی کاربر برای گردش حساب، شارژ، تأیید پرداخت و برداشت، یا درآمد قابل برداشت هنرمند پیدا نشد. گزارش درآمد مدیر سیستم و برآورد درآمد پنل هنرمند معادل ماندهٔ قابل برداشت نیستند.

| نیاز | قرارداد پیشنهادی برای بررسی و تأیید |
|---|---|
| تاریخچه | GET /api/wallet/transactions/ با صفحه‌بندی، شناسه، زمان، نوع، مبلغ و وضعیت. محدود به کیف پول حساب جاری |
| شارژ | POST /api/wallet/deposits/ با مبلغ، واحد و کلید idempotency. پاسخ شامل شناسه و URL درگاه |
| تأیید پرداخت | Webhook سمت سرور با اعتبارسنجی امضای درگاه. ثبت اتمیک اعتبار پس از بررسی مبلغ و شناسه. GET وضعیت برای UI |
| برداشت | POST /api/wallet/withdrawals/ با مقصد تأییدشده و کلید idempotency. رزرو اتمیک موجودی و ثبت وضعیت |
| درآمد هنرمند | GET /api/artist/earnings/ با بررسی مالکیت در سرور و تفکیک درآمد تسویه‌شده، در انتظار و قابل برداشت |

وابستگی‌ها شامل تعریف واحد پول، قرارداد درگاه، تطبیق پرداخت‌های تکراری، وضعیت تسویه و مالکیت کیف پول است. این مسیرها پیشنهادی هستند و Backend تغییر نکرد.

### Ads و جزئیات فریم‌ها

صفحه /ads/manage پس از دریافت پروفایل staff، فهرست صفحه‌بندی‌شده، کمپین‌ها، POST ساخت، PATCH ویرایش و فعال/غیرفعال، DELETE و GET آمار تبلیغ را از Slice موجود فراخوانی می‌کند. endpointهای مدیریت در DRF از IsAdminUser استفاده می‌کنند. Impression و Click در AudioAd موجودند و Video View تنها پس از تکمیل معتبر از endpoint Impression محاسبه می‌شود. UI جدید آمار هر تبلیغ از کمپین را نشان می‌دهد. گزارش تجمیعی کل کمپین اضافه نشده است.

چهار فریم جزئیات، عملیات موجود را با شناسهٔ انتخابی داخل همان Route اجرا می‌کنند. ورودی بدون شناسه حالت انتخاب مورد دارد. جزئیات بصری این بدنه‌ها هنوز تطبیق کامل Figma ندارند. ۲۳ فریم مسیر مصرف API دارند و ۲۴ فریم هنوز محتوای ثابت دارند. صفر فریم با نشست معتبر Django تأیید شده است.

| فریم | Static | Mock | API Connected | Form Functional | End-to-End Verified | توضیح |
|---|---|---|---|---|---|---|
| shorts | خیر | خیر | بله، در مقصد | — | خیر | /shorts |
| register | خیر | ترکیبی | بله | در سورس | خیر | فرم یا کاتالوگ API در سورس |
| top-charts | بله | بله | خیر | — | خیر | API ترند موجود است؛ قرارداد جدول رتبه‌بندی مستقل بررسی نشده |
| library | خیر | خیر | بله، در مقصد | در سورس | خیر | /library |
| onboarding | بله | بله | خیر | — | خیر | API علایق موجود است؛ خود فریم هنوز وصل نیست |
| login | خیر | ترکیبی | بله | در سورس | خیر | فرم یا کاتالوگ API در سورس |
| otp | بله | بله | خیر | — | خیر | API OTP پیامکی پیدا نشد |
| checkout | بله | بله | خیر | — | خیر | API پرداخت اشتراک معادل تسویهٔ مرچ نیست |
| cart | بله | بله | خیر | — | خیر | API سبد مرچ ندارد |
| live | بله | بله | خیر | — | خیر | سرویس رویداد و پخش زنده موجود نیست |
| subscription | خیر | خیر | بله، در مقصد | در سورس | خیر | /browse/trackpacks |
| store | بله | بله | خیر | — | خیر | API Beat معادل مرچ نیست |
| shorts-player | بله | بله | خیر | — | خیر | اتصال شناسه به ویدئو هنوز انجام نشده |
| artist | خیر | خیر | بله | عملیات موجود صفحهٔ هنرمند | خیر | /design/artist?artist=<name> |
| artist-tracks | بله | بله | خیر | — | خیر | نام هنرمند لازم است؛ صفحهٔ دیسکوگرافی |
| header-notifications | خیر | خیر | بله، در مقصد | — | خیر | /notifications |
| explore | خیر | خیر | بله | — | خیر | فرم یا کاتالوگ API در سورس |
| security-logs | بله | بله | خیر | — | خیر | API گزارش امنیتی کاربر پیدا نشد |
| now-playing | خیر | خیر | بله | عملیات موجود صفحهٔ ترک | خیر | /design/now-playing?id=<uuid> |
| artist-shorts | بله | بله | خیر | — | خیر | نام هنرمند و ویدئوهای همان هنرمند لازم است |
| recently-played | خیر | خیر | بله، در مقصد | — | خیر | /recently-played |
| categories | خیر | خیر | بله | — | خیر | GET /api/genres/browse/ |
| categories-alt | خیر | خیر | بله | — | خیر | GET /api/genres/browse/ |
| moods | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| notifications | خیر | خیر | بله، در مقصد | — | خیر | /notifications |
| profile | خیر | خیر | بله، در مقصد | — | خیر | /profile |
| security | خیر | خیر | بله، در مقصد | در سورس | خیر | /settings/change-password |
| account-menu | خیر | خیر | بله، در مقصد | — | خیر | /settings |
| stream-quality | بله | بله | خیر | — | خیر | نسخه‌های متعدد فایل صوتی در API موجود نیست |
| trends | خیر | خیر | بله، در مقصد | — | خیر | /trending |
| premium | خیر | خیر | بله، در مقصد | در سورس | خیر | /browse/trackpacks |
| popular-artists | خیر | خیر | بله | — | خیر | GET /api/big-card-artists/ |
| devices | بله | بله | خیر | — | خیر | API دستگاه‌های کاربر پیدا نشد |
| product | بله | بله | خیر | — | خیر | کاتالوگ مرچ ندارد |
| invoices | بله | بله | خیر | — | خیر | API فاکتور کاربر پیدا نشد؛ /wallet فقط موجودی می‌دهد |
| home | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| album | خیر | خیر | بله | — | خیر | /design/album?artist=<name>&title=<title> |
| orders | بله | بله | خیر | — | خیر | API سفارش مرچ ندارد |
| artist-about | بله | بله | خیر | — | خیر | دادهٔ بیوگرافی در Artist API؛ تب فریم متصل نشده |
| playlist | خیر | خیر | بله | عملیات موجود صفحهٔ پلی‌لیست | خیر | /design/playlist?id=<uuid> |
| notification-settings | بله | بله | خیر | — | خیر | API خواندن/حذف اعلان و ثبت Web Push موجود است؛ فرم تنظیمات متصل نیست |
| fan-club | بله | بله | خیر | — | خیر | API Follow و اشتراک هنرمند موجودند؛ تعاملات کلاب متصل نیست |
| now-playing-mobile-overlay | بله | بله | خیر | — | خیر | ترک یا صف فعال لازم است |
| explore-mobile | خیر | خیر | بله | — | خیر | فرم یا کاتالوگ API در سورس |
| home-mobile | بله | بله | خیر | — | خیر | دادهٔ ثابت؛ اتصال فریم باقی است |
| now-playing-mobile-lyrics | بله | بله | خیر | — | خیر | ترک یا صف فعال لازم است |
| shorts-mobile | خیر | خیر | بله، در مقصد | — | خیر | /shorts |

### تأیید فاز ۷

Build تولیدی و بررسی TypeScript در Build موفق بودند. Jest هر ۶ تست موجود را گذراند. Chromium با Playwright هر ۴۷ Route فریم و سه مسیر Ads، مدیریت Ads و Wallet را بدون نشست باز کرد. در بازهٔ مشاهده تا DOMContentLoaded، خطای JavaScript صفحه یا پاسخ HTTP ناموفق ثبت نشد. برخی مسیرها برای کاربر بدون نشست به ورود هدایت شدند. مشاهدهٔ پاسخ API، JWT و Refresh، CRUD Ads و عملیات Wallet روی Django انجام نشد. manage.py check پیش از بارگذاری پروژه با خطای نبود Django متوقف شد.


## فاز ۸ — ارزیابی فریم به فریم

۳۳ فریم در سورس مسیر مصرف API دارند. ۱۴ فریم هنوز محتوای ثابت دارند. ۱۰ فریم این فاز اتصال جدید دارند، ولی بدنه‌های React فعلی تطبیق پیکسلی کامل با لایه‌های Figma ندارند. در خانه فقط تازه‌ها متصل شد. Top Charts از ترند موجود استفاده می‌کند و جدول چندبازهٔ Figma پیاده نشده است. فرم مستقل OTP، دستگاه‌ها، گزارش امنیت، کیفیت صوت، تسویه و سفارش مرچ، کنسرت زنده و فاکتور به قراردادهای مفقود یا کار تکمیلی نیاز دارند. فریم‌های اعلان، فن‌کلاب و آنبوردینگ با وجود Backend جزئی، هنوز به UI واقعی نیاز دارند. Artist Dashboard و عملیات مالی فاقد Endpoint در Wallet همچنان Deferred هستند.

| فریم | Static | Mock | API Connected | Functional | E2E Verified | Deferred | توضیح |
|---|---|---|---|---|---|---|---|
| shorts | خیر | خیر | بله، در مقصد | — | خیر | — | /shorts |
| register | خیر | ترکیبی | بله | در سورس | خیر | — | فرم یا کاتالوگ API در سورس |
| top-charts | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/trending/؛ رتبه‌بندی ساعتی و هفتگی Figma موجود نیست |
| library | خیر | خیر | بله، در مقصد | در سورس | بله، خواندن فهرست با نشست محلی | — | /library |
| onboarding | بله | بله | خیر | — | خیر | بخشی از قابلیت | API علایق موجود است؛ خود فریم هنوز وصل نیست |
| login | خیر | ترکیبی | بله | در سورس | خیر | — | فرم یا کاتالوگ API در سورس |
| otp | بله | بله | خیر | — | خیر | بخشی از قابلیت | API OTP پیامکی پیدا نشد |
| checkout | بله | بله | خیر | — | خیر | بخشی از قابلیت | API پرداخت اشتراک معادل تسویهٔ مرچ نیست |
| cart | بله | بله | خیر | — | خیر | بخشی از قابلیت | API سبد مرچ ندارد |
| live | بله | بله | خیر | — | خیر | بخشی از قابلیت | سرویس رویداد و پخش زنده موجود نیست |
| subscription | خیر | خیر | بله، در مقصد | در سورس | خیر | — | /browse/trackpacks |
| store | بله | بله | خیر | — | خیر | بخشی از قابلیت | API Beat معادل مرچ نیست |
| shorts-player | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/shorts/<uuid>/؛ استفاده از ReelsViewer |
| artist | خیر | خیر | بله | عملیات موجود صفحهٔ هنرمند | خیر | — | /design/artist?artist=<name> |
| artist-tracks | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/artists/<name>/songs/؛ صفحه‌بندی cursor |
| header-notifications | خیر | خیر | بله، در مقصد | — | خیر | — | /notifications |
| explore | خیر | خیر | بله | — | خیر | — | فرم یا کاتالوگ API در سورس |
| security-logs | بله | بله | خیر | — | خیر | بخشی از قابلیت | API گزارش امنیتی کاربر پیدا نشد |
| now-playing | خیر | خیر | بله | عملیات موجود صفحهٔ ترک | خیر | — | /design/now-playing?id=<uuid> |
| artist-shorts | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/artists/<name>/؛ ویدئوهای مرتبط |
| recently-played | خیر | خیر | بله، در مقصد | — | خیر | — | /recently-played |
| categories | خیر | خیر | بله | — | خیر | — | GET /api/genres/browse/ |
| categories-alt | خیر | خیر | بله | — | خیر | — | GET /api/genres/browse/ |
| moods | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/tt/recommendations/categories/ |
| notifications | خیر | خیر | بله، در مقصد | — | خیر | — | /notifications |
| profile | خیر | خیر | بله، در مقصد | — | خیر | — | /profile |
| security | خیر | خیر | بله، در مقصد | در سورس | خیر | — | /settings/change-password |
| account-menu | خیر | خیر | بله، در مقصد | — | خیر | — | /settings |
| stream-quality | بله | بله | خیر | — | خیر | بخشی از قابلیت | نسخه‌های متعدد فایل صوتی در API موجود نیست |
| trends | خیر | خیر | بله، در مقصد | — | خیر | — | /trending |
| premium | خیر | خیر | بله، در مقصد | در سورس | خیر | — | /browse/trackpacks |
| popular-artists | خیر | خیر | بله | — | خیر | — | GET /api/big-card-artists/ |
| devices | بله | بله | خیر | — | خیر | بخشی از قابلیت | API دستگاه‌های کاربر پیدا نشد |
| product | بله | بله | خیر | — | خیر | بخشی از قابلیت | کاتالوگ مرچ ندارد |
| invoices | بله | بله | خیر | — | خیر | بخشی از قابلیت | API فاکتور کاربر پیدا نشد؛ /wallet فقط موجودی می‌دهد |
| home | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/fresh-tracks/؛ بخش تازه‌ها |
| album | خیر | خیر | بله | — | خیر | — | /design/album?artist=<name>&title=<title> |
| orders | بله | بله | خیر | — | خیر | بخشی از قابلیت | API سفارش مرچ ندارد |
| artist-about | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | GET /api/artists/<name>/؛ زندگی‌نامه |
| playlist | خیر | خیر | بله | عملیات موجود صفحهٔ پلی‌لیست | خیر | — | /design/playlist?id=<uuid> |
| notification-settings | بله | بله | خیر | — | خیر | بخشی از قابلیت | API خواندن/حذف اعلان و ثبت Web Push موجود است؛ فرم تنظیمات متصل نیست |
| fan-club | بله | بله | خیر | — | خیر | بخشی از قابلیت | API Follow و اشتراک هنرمند موجودند؛ تعاملات کلاب متصل نیست |
| now-playing-mobile-overlay | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | TrackDetail با id؛ نمایش اختصاصی موبایل باقی است |
| explore-mobile | خیر | خیر | بله | — | خیر | — | فرم یا کاتالوگ API در سورس |
| home-mobile | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | همان فهرست واکنش‌گرا |
| now-playing-mobile-lyrics | خیر | خیر | بله | در سورس | خیر | تطبیق کامل Figma | TrackDetail با id؛ تطبیق لایه‌های متن ترانه باقی است |
| shorts-mobile | خیر | خیر | بله، در مقصد | — | خیر | — | /shorts |

### تست‌های اجراشده

- Build و TypeScript با تنظیم معمول و با نشانی Django محلی موفق شدند. Jest هر ۶ تست موجود را گذراند.
- `manage.py check` با Django نصب‌شده در محیط موقت اجرا شد و ۱۵ هشدار مدل گزارش داد. ۱۸ تست موجود users، رویدادهای Ads و subscriptions روی SQLite موقت موفق شدند. Schema پروژه از مدل‌های فعلی ایجاد شد. Migrationهای پروژه روی PostgreSQL و وابستگی pg_trgm بررسی نشدند.
- DRF با حساب آزمایشی واقعی JWT Login و Refresh را پاسخ داد. دسترسی ناشناس به پروفایل ۴۰۱ بود. مدیریت Ads برای حساب معمولی ۴۰۳ و برای staff موفق بود. ایجاد، دریافت، ویرایش، آمار و حذف تبلیغ و ۴۰۴ بعد از حذف با API واقعی تأیید شدند.
- Chromium تمام ۴۷ مسیر فریم و سه مسیر Wallet و Ads را بدون نشست باز کرد. هیچ خطای JavaScript صفحه یا پاسخ HTTP ناموفق تا DOMContentLoaded ثبت نشد.
- مرورگر با JWT صادرشده از Django محلی، Wallet، Ads مدیریت و ورود به کتابخانه از /design/library را باز کرد. پاسخ واقعی پروفایل، فهرست Ads و پلی‌لیست‌ها ۲۰۰ بود و خطای JavaScript صفحه ثبت نشد. داده‌های آزمایشگاهی بودند و فهرست کتابخانه خالی بود. ورود از خود فرم، Refresh خودکار در مرورگر، CRUD از UI و آزمون کامل داده‌های هر ۴۷ فریم هنوز تأیید نشده‌اند.
