import { apiSlice } from "./apiSlice";

type Song = { unique_id: string; title: string };
export type Room = {
  id: string; host: number; capacity: number; current_song: Song | null;
  playing: boolean; position_ms: number; updated_at: string; expires_at: string; revision: number;
};
type Participant = { user: number; joined_at: string };
type Invitation = { id: string; room: string; invitee: number; expires_at: string };
type QueueItem = { id: number; song: Song; added_by: number };
type Playback = { action: "play" | "pause" | "resume" | "next" } | { action: "seek"; position_ms: number };
type Command = { room: string; path: "close" | "leave" } |
  { room: string; path: "join"; body: { invitation: string } } |
  { room: string; path: "invitations"; body: { user: number } } |
  { room: string; path: "queue/add"; body: { song: string } } |
  { room: string; path: "playback"; body: Playback } |
  { room: string; path: "remove"; item: number } |
  { room: string; path: "remove-participant"; user: number } |
  { room: string; path: "revoke-invitation"; invitation: string };
const root = "listening-rooms/";
const roomPath = (id: string, tail = "") => root + encodeURIComponent(id) + "/" + (tail ? tail + "/" : "");

export const roomsApi = apiSlice.enhanceEndpoints({ addTagTypes: ["ListeningRooms"] }).injectEndpoints({
  endpoints: (build) => ({
    getRooms: build.query<Room[], void>({ query: () => root, providesTags: ["ListeningRooms"] }),
    getRoom: build.query<Room, string>({ query: (id) => roomPath(id), providesTags: ["ListeningRooms"] }),
    getRoomParticipants: build.query<Participant[], string>({ query: (id) => roomPath(id, "participants"), providesTags: ["ListeningRooms"] }),
    getRoomInvitations: build.query<Invitation[], void>({ query: () => root + "invitations/", providesTags: ["ListeningRooms"] }),
    getRoomSentInvitations: build.query<Invitation[], string>({
      query: id => roomPath(id, "invitations"), providesTags: ["ListeningRooms"],
    }),
    getRoomQueue: build.query<QueueItem[], string>({ query: (id) => roomPath(id, "queue"), providesTags: ["ListeningRooms"] }),
    getRoomTrack: build.query<Song & { track_url: string | null }, { room: string; song: string }>({
      query: ({ room }) => roomPath(room, "track"),
    }),
    createListeningRoom: build.mutation<Room, void>({
      query: () => ({ url: root, method: "POST" }), invalidatesTags: ["ListeningRooms"],
    }),
    changeListeningRoom: build.mutation<unknown, Command>({
      query: command => {
        switch (command.path) {
          case "remove":
            return { url: roomPath(command.room, `queue/${command.item}`), method: "DELETE" };
          case "remove-participant":
            return { url: roomPath(command.room, `participants/${command.user}`), method: "DELETE" };
          case "revoke-invitation":
            return { url: roomPath(command.room, `invitations/${encodeURIComponent(command.invitation)}`), method: "DELETE" };
          default:
            return { url: roomPath(command.room, command.path), method: "POST", body: "body" in command ? command.body : undefined };
        }
      },
      invalidatesTags: ["ListeningRooms"],
    }),
  }),
});

export const { useGetRoomsQuery, useGetRoomQuery, useGetRoomParticipantsQuery, useGetRoomInvitationsQuery,
  useGetRoomSentInvitationsQuery, useGetRoomQueueQuery, useGetRoomTrackQuery, useCreateListeningRoomMutation, useChangeListeningRoomMutation } = roomsApi;
